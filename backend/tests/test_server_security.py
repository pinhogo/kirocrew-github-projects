from __future__ import annotations

import hashlib
import hmac
import os
import sys
import time
import unittest
from pathlib import Path
from unittest import mock

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

import server  # noqa: E402


def _make_v2_headers(
    secret: str,
    method: str,
    target: str,
    body: bytes,
    ts: int,
    nonce: str,
) -> dict[str, str]:
    body_hash = hashlib.sha256(body or b"").hexdigest()
    msg = f"v2:{ts}:{nonce}:{method}:{target}:{body_hash}"
    sig = hmac.new(secret.encode("utf-8"), msg.encode("utf-8"), hashlib.sha256).hexdigest()
    return {
        "X-KiroCrew-Proxy-V2": f"{ts}:{sig}",
        "X-KiroCrew-Proxy-Nonce": nonce,
    }


def _make_v1_headers(
    secret: str,
    method: str,
    target: str,
    body: bytes,
    ts: int,
) -> dict[str, str]:
    body_hash = hashlib.sha256(body or b"").hexdigest()
    msg = f"{ts}:{method}:{target}:{body_hash}"
    sig = hmac.new(secret.encode("utf-8"), msg.encode("utf-8"), hashlib.sha256).hexdigest()
    return {
        "X-KiroCrew-Proxy": f"{ts}:{sig}",
    }


class TestVerifyGatewayHmac(unittest.TestCase):
    def setUp(self) -> None:
        self._fresh_cache = server._ReplayCache()
        self._cache_patch = mock.patch.object(server, "_NONCE_CACHE", self._fresh_cache)
        self._cache_patch.start()
        self.addCleanup(self._cache_patch.stop)

    def test_standalone_mode_without_secret_returns_true(self) -> None:
        with mock.patch.dict(os.environ, {}, clear=False):
            os.environ.pop("KIROCREW_PROXY_SECRET", None)
            self.assertTrue(server._verify_gateway_hmac("GET", "/api/projects", b"", {}))

    def test_v2_valid_hmac_and_replay_rejected(self) -> None:
        secret = "test-proxy-secret"
        now = int(time.time())
        nonce = "0123456789abcdef0123456789abcdef"
        body = b'{"owner":"octocat"}'
        headers = _make_v2_headers(secret, "POST", "/api/tasks", body, now, nonce)

        with mock.patch.dict(os.environ, {"KIROCREW_PROXY_SECRET": secret}):
            self.assertTrue(server._verify_gateway_hmac("POST", "/api/tasks", body, headers))
            # Replaying the exact same nonce must fail
            self.assertFalse(server._verify_gateway_hmac("POST", "/api/tasks", body, headers))

    def test_v2_expired_timestamp_rejected(self) -> None:
        secret = "test-proxy-secret"
        expired_ts = int(time.time()) - 120
        nonce = "abcdef0123456789abcdef0123456789"
        headers = _make_v2_headers(secret, "GET", "/api/projects", b"", expired_ts, nonce)

        with mock.patch.dict(os.environ, {"KIROCREW_PROXY_SECRET": secret}):
            self.assertFalse(server._verify_gateway_hmac("GET", "/api/projects", b"", headers))

    def test_v2_invalid_signature_rejected(self) -> None:
        secret = "test-proxy-secret"
        now = int(time.time())
        nonce = "fedcba9876543210fedcba9876543210"
        headers = {
            "X-KiroCrew-Proxy-V2": f"{now}:{'0' * 64}",
            "X-KiroCrew-Proxy-Nonce": nonce,
        }

        with mock.patch.dict(os.environ, {"KIROCREW_PROXY_SECRET": secret}):
            self.assertFalse(server._verify_gateway_hmac("GET", "/api/projects", b"", headers))

    def test_v2_invalid_nonce_format_rejected(self) -> None:
        secret = "test-proxy-secret"
        now = int(time.time())
        for bad_nonce in ("short", "g" * 32, "A" * 32, "0" * 31, "0" * 33):
            headers = _make_v2_headers(secret, "GET", "/api/projects", b"", now, bad_nonce)
            with mock.patch.dict(os.environ, {"KIROCREW_PROXY_SECRET": secret}):
                self.assertFalse(
                    server._verify_gateway_hmac("GET", "/api/projects", b"", headers),
                    msg=f"Expected rejection for bad nonce: {bad_nonce!r}",
                )

    def test_v1_valid_hmac_accepted(self) -> None:
        secret = "test-proxy-secret"
        now = int(time.time())
        body = b'{"project_number":1}'
        headers = _make_v1_headers(secret, "POST", "/api/tasks", body, now)

        with mock.patch.dict(os.environ, {"KIROCREW_PROXY_SECRET": secret}):
            self.assertTrue(server._verify_gateway_hmac("POST", "/api/tasks", body, headers))

    def test_v1_invalid_signature_rejected(self) -> None:
        secret = "test-proxy-secret"
        now = int(time.time())
        headers = {"X-KiroCrew-Proxy": f"{now}:invalid-signature"}

        with mock.patch.dict(os.environ, {"KIROCREW_PROXY_SECRET": secret}):
            self.assertFalse(server._verify_gateway_hmac("GET", "/api/projects", b"", headers))


class TestReplayCache(unittest.TestCase):
    def test_accept_expiry_cleanup(self) -> None:
        cache = server._ReplayCache(max_entries=2)
        self.assertTrue(cache.accept("n1", expires_at=100.0, now=50.0))
        self.assertFalse(cache.accept("n1", expires_at=100.0, now=60.0))
        # Once past expires_at, expired entry is evicted and nonce can be accepted again
        self.assertTrue(cache.accept("n1", expires_at=200.0, now=101.0))

    def test_accept_max_entries_bound(self) -> None:
        cache = server._ReplayCache(max_entries=2)
        self.assertTrue(cache.accept("n1", expires_at=100.0, now=50.0))
        self.assertTrue(cache.accept("n2", expires_at=100.0, now=50.0))
        # Cache is full with non-expired entries
        self.assertFalse(cache.accept("n3", expires_at=100.0, now=50.0))
        # After expiry, space is reclaimed
        self.assertTrue(cache.accept("n3", expires_at=200.0, now=101.0))


class TestParseProjectNumber(unittest.TestCase):
    def test_none_and_empty_return_none(self) -> None:
        self.assertIsNone(server._parse_project_number(None))
        self.assertIsNone(server._parse_project_number(""))

    def test_zero_and_negative_return_none(self) -> None:
        self.assertIsNone(server._parse_project_number(0))
        self.assertIsNone(server._parse_project_number(-1))

    def test_positive_int_and_numeric_string_return_int(self) -> None:
        self.assertEqual(server._parse_project_number("5"), 5)
        self.assertEqual(server._parse_project_number(5), 5)

    def test_invalid_string_raises_value_error(self) -> None:
        with self.assertRaises(ValueError):
            server._parse_project_number("not-a-number")


if __name__ == "__main__":
    unittest.main()
