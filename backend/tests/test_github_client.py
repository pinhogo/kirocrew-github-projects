from __future__ import annotations

import sys
import unittest
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

import github_client  # noqa: E402


@unittest.skipUnless(
    hasattr(github_client, "validate_repository"),
    "validate_repository not available yet",
)
class TestValidateRepository(unittest.TestCase):
    def test_valid_repositories(self) -> None:
        for repo in (
            "owner/repo",
            "my-org/my-repo",
            "user_1/repo.name-2_3",
            "  octocat/hello-world  ",
        ):
            self.assertEqual(github_client.validate_repository(repo), repo.strip())

    def test_rejects_invalid_repositories(self) -> None:
        for bad in (
            "",
            "   ",
            "owneronly",
            "owner/repo with space",
            "owner/repo;rm -rf /",
            "owner/repo$(whoami)",
            "owner/repo|cat",
            "a/b/c",
            "/repo",
            "owner/",
        ):
            with self.assertRaises(ValueError, msg=f"Expected ValueError for {bad!r}"):
                github_client.validate_repository(bad)


@unittest.skipUnless(
    hasattr(github_client, "validate_issue_number"),
    "validate_issue_number not available yet",
)
class TestValidateIssueNumber(unittest.TestCase):
    def test_valid_positive_int_and_string(self) -> None:
        self.assertEqual(github_client.validate_issue_number(1), 1)
        self.assertEqual(github_client.validate_issue_number(42), 42)
        self.assertEqual(github_client.validate_issue_number("7"), 7)

    def test_rejects_invalid_issue_numbers(self) -> None:
        for bad in (0, -1, -99, True, False, "0", "-5", "abc", "", None):
            with self.assertRaises(ValueError, msg=f"Expected ValueError for {bad!r}"):
                github_client.validate_issue_number(bad)


@unittest.skipUnless(
    hasattr(github_client, "_find_status_field"),
    "_find_status_field not available yet",
)
class TestFindStatusField(unittest.TestCase):
    def test_prefers_exact_status_field_over_other_single_select_fields(self) -> None:
        project_info = {
            "status_fields": [
                {"id": "f-priority", "name": "Priority", "options": [{"id": "p1", "name": "High"}]},
                {"id": "f-status", "name": "Status", "options": [{"id": "s1", "name": "Todo"}]},
            ]
        }
        field = github_client._find_status_field(project_info)
        self.assertEqual(field["id"], "f-status")

    def test_raises_value_error_when_no_status_field(self) -> None:
        with self.assertRaises(ValueError):
            github_client._find_status_field({"status_fields": []})
        with self.assertRaises(ValueError):
            github_client._find_status_field({})


@unittest.skipUnless(
    hasattr(github_client, "_serialize_option"),
    "_serialize_option not available yet",
)
class TestSerializeOption(unittest.TestCase):
    def test_preserves_fields(self) -> None:
        opt = {
            "id": "opt-1",
            "name": "In Progress",
            "color": "BLUE",
            "description": "Currently being worked on",
        }
        self.assertEqual(
            github_client._serialize_option(opt),
            {
                "id": "opt-1",
                "name": "In Progress",
                "color": "BLUE",
                "description": "Currently being worked on",
            },
        )

    def test_normalizes_invalid_color_to_gray(self) -> None:
        opt = {
            "id": "opt-2",
            "name": "Blocked",
            "color": "MAGENTA",
            "description": "",
        }
        result = github_client._serialize_option(opt)
        self.assertEqual(result["color"], "GRAY")
        self.assertEqual(result["id"], "opt-2")
        self.assertEqual(result["name"], "Blocked")
        self.assertEqual(result["description"], "")


if __name__ == "__main__":
    unittest.main()
