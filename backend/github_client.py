"""GitHub Projects v2 client for the github-projects Kiro Crew App.

Handles listing, creating, moving, and deleting tasks via GitHub's GraphQL API and gh CLI.
"""

from __future__ import annotations

import json
import logging
import os
import re
import subprocess
import threading
import time
from dataclasses import dataclass
from typing import Any

logger = logging.getLogger(__name__)

GET_OWNER_PROJECTS_QUERY = """
query($owner: String!) {
  repositoryOwner(login: $owner) {
    ... on User {
      projectsV2(first: 20) {
        nodes {
          id
          number
          title
          url
          closed
        }
      }
    }
    ... on Organization {
      projectsV2(first: 20) {
        nodes {
          id
          number
          title
          url
          closed
        }
      }
    }
  }
}
"""

GET_PROJECT_DETAILS_QUERY = """
query($owner: String!, $number: Int!) {
  repositoryOwner(login: $owner) {
    ... on User {
      projectV2(number: $number) {
        id
        number
        title
        url
        closed
        fields(first: 50) {
          nodes {
            ... on ProjectV2SingleSelectField {
              id
              name
              options {
                id
                name
                color
                description
              }
            }
          }
        }
      }
    }
    ... on Organization {
      projectV2(number: $number) {
        id
        number
        title
        url
        closed
        fields(first: 50) {
          nodes {
            ... on ProjectV2SingleSelectField {
              id
              name
              options {
                id
                name
                color
                description
              }
            }
          }
        }
      }
    }
  }
}
"""

GET_PROJECT_ITEMS_PAGE_QUERY = """
query($owner: String!, $number: Int!, $cursor: String, $first: Int!) {
  repositoryOwner(login: $owner) {
    ... on User {
      projectV2(number: $number) {
        items(first: $first, after: $cursor) {
          totalCount
          pageInfo {
            hasNextPage
            endCursor
          }
          nodes {
            id
            type
            fieldValues(first: 20) {
              nodes {
                ... on ProjectV2ItemFieldSingleSelectValue {
                  name
                  field {
                    ... on ProjectV2SingleSelectField {
                      name
                    }
                  }
                }
              }
            }
            content {
              ... on DraftIssue {
                title
                body
              }
              ... on Issue {
                number
                title
                url
                body
                repository {
                  nameWithOwner
                }
              }
              ... on PullRequest {
                number
                title
                url
                body
                repository {
                  nameWithOwner
                }
              }
            }
          }
        }
      }
    }
    ... on Organization {
      projectV2(number: $number) {
        items(first: $first, after: $cursor) {
          totalCount
          pageInfo {
            hasNextPage
            endCursor
          }
          nodes {
            id
            type
            fieldValues(first: 20) {
              nodes {
                ... on ProjectV2ItemFieldSingleSelectValue {
                  name
                  field {
                    ... on ProjectV2SingleSelectField {
                      name
                    }
                  }
                }
              }
            }
            content {
              ... on DraftIssue {
                title
                body
              }
              ... on Issue {
                number
                title
                url
                body
                repository {
                  nameWithOwner
                }
              }
              ... on PullRequest {
                number
                title
                url
                body
                repository {
                  nameWithOwner
                }
              }
            }
          }
        }
      }
    }
  }
}
"""


_REPO_PATTERN = re.compile(r"^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$")

_PROJECT_DETAILS_CACHE_TTL = 30.0
_PROJECT_DETAILS_CACHE: dict[tuple[str, int], tuple[float, dict[str, Any]]] = {}
_PROJECT_DETAILS_CACHE_LOCK = threading.Lock()


def invalidate_project_details_cache(
    owner: str | None = None,
    project_number: int | None = None,
) -> None:
    """Clear cached project details globally, by owner, by project number, or for a specific pair."""
    normalized_owner = owner.strip().lower() if isinstance(owner, str) and owner.strip() else None
    with _PROJECT_DETAILS_CACHE_LOCK:
        if normalized_owner is None and project_number is None:
            _PROJECT_DETAILS_CACHE.clear()
            return
        if normalized_owner is not None and project_number is not None:
            _PROJECT_DETAILS_CACHE.pop((normalized_owner, project_number), None)
            return
        keys_to_remove = [
            key
            for key in _PROJECT_DETAILS_CACHE
            if (normalized_owner is None or key[0] == normalized_owner)
            and (project_number is None or key[1] == project_number)
        ]
        for key in keys_to_remove:
            _PROJECT_DETAILS_CACHE.pop(key, None)


def _check_repo_allowed(repo: str) -> None:
    """Enforce optional KIROCREW_ALLOWED_REPOS allowlist (comma-separated owner/repo or owner/*)."""
    raw = os.environ.get("KIROCREW_ALLOWED_REPOS", "").strip()
    if not raw:
        return
    patterns = [p.strip().lower() for p in raw.split(",") if p.strip()]
    if not patterns:
        return
    repo_lower = repo.lower()
    repo_owner = repo_lower.split("/", 1)[0]
    for pattern in patterns:
        if pattern == repo_lower:
            return
        if pattern.endswith("/*") and pattern[:-2] == repo_owner:
            return
    raise ValueError("Repository is not in KIROCREW_ALLOWED_REPOS allowlist.")


def validate_repository(repository: Any) -> str:
    """Validate GitHub repository identifier in strict 'owner/repo' format."""
    if not isinstance(repository, str):
        raise ValueError("repository must be a string in 'owner/repo' format")
    repo = repository.strip()
    if not _REPO_PATTERN.fullmatch(repo):
        raise ValueError(f"Invalid repository format: '{repository}'")
    _check_repo_allowed(repo)
    return repo


def validate_issue_number(number: Any) -> int:
    """Validate that an issue number is a positive integer."""
    if isinstance(number, (bool, float)):
        raise ValueError("number must be a positive integer")
    try:
        num = int(number)
    except (TypeError, ValueError) as exc:
        raise ValueError("number must be a positive integer") from exc
    if num <= 0:
        raise ValueError("number must be a positive integer")
    return num


def run_gh_text(
    args: list[str],
    timeout: float = 30.0,
    input_text: str | None = None,
) -> str:
    """Execute gh CLI command safely without shell and return raw stdout."""
    cmd = ["gh", *args]
    try:
        proc = subprocess.run(
            cmd,
            input=input_text,
            capture_output=True,
            text=True,
            timeout=timeout,
            check=True,
            shell=False,
        )
        return proc.stdout
    except subprocess.CalledProcessError as e:
        logger.error(f"gh command failed: {e.stderr}")
        raise RuntimeError(f"GitHub CLI error: {e.stderr.strip() or e.stdout.strip()}") from e
    except subprocess.TimeoutExpired as e:
        raise TimeoutError(f"GitHub CLI timed out after {timeout}s") from e


def run_gh_command(
    args: list[str],
    timeout: float = 30.0,
    input_text: str | None = None,
) -> dict[str, Any]:
    """Execute gh CLI command safely and parse JSON output."""
    stdout = run_gh_text(args, timeout=timeout, input_text=input_text)
    return json.loads(stdout)


def run_graphql_query(query: str, variables: dict[str, Any] | None = None) -> dict[str, Any]:
    """Run GraphQL query via gh api graphql using JSON stdin for full variable type support."""
    payload: dict[str, Any] = {"query": query}
    if variables:
        payload["variables"] = {k: v for k, v in variables.items() if v is not None}
    return run_gh_command(["api", "graphql", "--input", "-"], input_text=json.dumps(payload))


def get_current_user() -> str:
    """Retrieve current authenticated GitHub user login."""
    try:
        data = run_gh_command(["api", "user", "--jq", "{login: .login}"])
        return data.get("login", "")
    except Exception:
        return ""


def resolve_owner(owner: str | None = None) -> str:
    """Resolve explicit owner or fall back to the authenticated gh CLI user."""
    target = (owner or "").strip()
    if target:
        return target
    viewer = get_current_user()
    if not viewer:
        raise RuntimeError(
            "Unable to detect GitHub owner. Authenticate with `gh auth login --scopes project` or specify an owner."
        )
    return viewer


def list_projects(owner: str | None = None) -> tuple[str, list[dict[str, Any]]]:
    """List available open GitHub Projects v2 for an owner (defaults to current user)."""
    target_owner = resolve_owner(owner)

    data = run_graphql_query(GET_OWNER_PROJECTS_QUERY, {"owner": target_owner})
    owner_node = data.get("data", {}).get("repositoryOwner") or {}
    projects_node = owner_node.get("projectsV2") or {}
    nodes = projects_node.get("nodes") or []

    projects = [
        {
            "id": p.get("id"),
            "number": p.get("number"),
            "title": p.get("title"),
            "url": p.get("url"),
            "closed": p.get("closed", False),
            "owner": target_owner,
        }
        for p in nodes
        if not p.get("closed")
    ]
    return target_owner, projects


def get_project_details(
    owner: str | None,
    project_number: int,
    use_cache: bool = True,
) -> dict[str, Any]:
    """Fetch project details including custom single-select status fields."""
    target_owner = resolve_owner(owner)
    cache_key = (target_owner.lower(), project_number)

    if use_cache:
        with _PROJECT_DETAILS_CACHE_LOCK:
            cached = _PROJECT_DETAILS_CACHE.get(cache_key)
            if cached is not None:
                cached_at, cached_value = cached
                if (time.monotonic() - cached_at) < _PROJECT_DETAILS_CACHE_TTL:
                    return cached_value

    data = run_graphql_query(
        GET_PROJECT_DETAILS_QUERY, {"owner": target_owner, "number": project_number}
    )
    owner_node = data.get("data", {}).get("repositoryOwner") or {}
    project = owner_node.get("projectV2") or {}
    if not project:
        raise ValueError(f"Project #{project_number} for owner '{target_owner}' not found.")

    status_fields = []
    fields = (project.get("fields") or {}).get("nodes") or []
    for f in fields:
        if f.get("name") and f.get("options"):
            status_fields.append({
                "id": f.get("id"),
                "name": f.get("name"),
                "options": [
                    {
                        "id": opt.get("id"),
                        "name": opt.get("name"),
                        "color": opt.get("color") or "GRAY",
                        "description": opt.get("description") or "",
                    }
                    for opt in f.get("options", [])
                ],
            })

    result = {
        "id": project.get("id"),
        "number": project.get("number"),
        "title": project.get("title"),
        "url": project.get("url"),
        "owner": target_owner,
        "closed": project.get("closed"),
        "status_fields": status_fields,
    }
    with _PROJECT_DETAILS_CACHE_LOCK:
        _PROJECT_DETAILS_CACHE[cache_key] = (time.monotonic(), result)
    return result


def list_project_tasks(owner: str | None, project_number: int, limit: int = 300) -> dict[str, Any]:
    """Fetch all tasks/items in a project with automatic pagination."""
    project_info = get_project_details(owner, project_number, use_cache=False)
    target_owner = project_info["owner"]
    project_id = project_info["id"]

    all_tasks = []
    cursor = None
    has_next = True
    total_count = 0
    page_size = 100

    while has_next and len(all_tasks) < limit:
        batch_size = min(page_size, limit - len(all_tasks))
        vars_payload: dict[str, Any] = {
            "owner": target_owner,
            "number": project_number,
            "first": batch_size,
        }
        if cursor:
            vars_payload["cursor"] = cursor

        data = run_graphql_query(GET_PROJECT_ITEMS_PAGE_QUERY, vars_payload)
        owner_node = data.get("data", {}).get("repositoryOwner") or {}
        project = owner_node.get("projectV2") or {}
        items_conn = project.get("items") or {}

        raw_total = items_conn.get("totalCount")
        if isinstance(raw_total, int):
            total_count = raw_total

        page_info = items_conn.get("pageInfo") or {}
        has_next = page_info.get("hasNextPage", False)
        cursor = page_info.get("endCursor")

        nodes = items_conn.get("nodes") or []
        for node in nodes:
            item_id = node.get("id")
            item_type = node.get("type")
            content = node.get("content") or {}

            # Status field resolution
            status_name = "No Status"
            for fv in (node.get("fieldValues") or {}).get("nodes", []):
                if fv and fv.get("name"):
                    status_name = fv.get("name")
                    break

            all_tasks.append({
                "id": item_id,
                "type": item_type,
                "title": content.get("title") or "Untitled",
                "body": content.get("body") or "",
                "status": status_name,
                "number": content.get("number"),
                "url": content.get("url"),
                "repository": (content.get("repository") or {}).get("nameWithOwner"),
            })

    truncated = bool(has_next)
    return {
        "owner": target_owner,
        "project": {
            "id": project_id,
            "number": project_number,
            "title": project_info["title"],
            "url": project_info.get("url"),
            "owner": target_owner,
            "status_fields": project_info["status_fields"],
        },
        "tasks": all_tasks,
        "truncated": truncated,
        "total_count": total_count or len(all_tasks),
    }


def update_task_status(owner: str | None, project_number: int, item_id: str, status_name: str) -> dict[str, Any]:
    """Move a task to any valid single-select status column."""
    project_info = get_project_details(owner, project_number)
    project_id = project_info["id"]

    status_field = _find_status_field(project_info)
    target_field_id = status_field.get("id")
    target_option_id = None

    for opt in status_field.get("options") or []:
        if (opt.get("name") or "").strip().lower() == status_name.strip().lower():
            target_option_id = opt.get("id")
            break

    if not target_field_id or not target_option_id:
        raise ValueError(f"Status '{status_name}' not found in project columns.")

    mutation = """
    mutation($projectId: ID!, $itemId: ID!, $fieldId: ID!, $optionId: String!) {
      updateProjectV2ItemFieldValue(
        input: {
          projectId: $projectId
          itemId: $itemId
          fieldId: $fieldId
          value: { singleSelectOptionId: $optionId }
        }
      ) {
        projectV2Item {
          id
        }
      }
    }
    """
    data = run_graphql_query(
        mutation,
        {
            "projectId": project_id,
            "itemId": item_id,
            "fieldId": target_field_id,
            "optionId": target_option_id,
        },
    )
    return {"ok": True, "itemId": item_id, "newStatus": status_name}


def create_task(
    owner: str | None,
    project_number: int,
    title: str,
    body: str = "",
    status: str | None = None,
) -> dict[str, Any]:
    """Create a new draft task in the project, optionally setting its initial status column."""
    project_info = get_project_details(owner, project_number)
    target_owner = project_info["owner"]
    project_id = project_info["id"]

    mutation = """
    mutation($projectId: ID!, $title: String!, $body: String) {
      addProjectV2DraftIssue(
        input: {
          projectId: $projectId
          title: $title
          body: $body
        }
      ) {
        projectItem {
          id
        }
      }
    }
    """
    res = run_graphql_query(mutation, {"projectId": project_id, "title": title, "body": body})
    item_id = res.get("data", {}).get("addProjectV2DraftIssue", {}).get("projectItem", {}).get("id")

    if not item_id:
        raise RuntimeError("Failed to create item in GitHub Project.")

    # If an initial status was specified, move to that column
    if status:
        try:
            update_task_status(target_owner, project_number, item_id, status)
        except Exception as e:
            logger.warning(f"Item created with ID {item_id}, but failed to set initial status: {e}")

    return {"ok": True, "id": item_id, "title": title, "status": status}


def delete_task(owner: str | None, project_number: int, item_id: str) -> dict[str, Any]:
    """Delete an item completely from the project."""
    project_info = get_project_details(owner, project_number)
    project_id = project_info["id"]

    mutation = """
    mutation($projectId: ID!, $itemId: ID!) {
      deleteProjectV2Item(
        input: {
          projectId: $projectId
          itemId: $itemId
        }
      ) {
        deletedItemId
      }
    }
    """
    res = run_graphql_query(mutation, {"projectId": project_id, "itemId": item_id})
    deleted_id = res.get("data", {}).get("deleteProjectV2Item", {}).get("deletedItemId")
    return {"ok": True, "deletedItemId": deleted_id or item_id}


def get_issue_details(repository: str, number: int) -> dict[str, Any]:
    """Fetch issue state, comments, labels, and assignees via gh CLI."""
    repo = validate_repository(repository)
    num = validate_issue_number(number)
    data = run_gh_command(
        [
            "issue",
            "view",
            str(num),
            "--repo",
            repo,
            "--json",
            "state,comments,labels,assignees,url,title,body",
        ]
    )

    raw_comments = data.get("comments") or []
    comments = []
    for comment in raw_comments:
        if not isinstance(comment, dict):
            continue
        author_obj = comment.get("author")
        author_login = (
            author_obj.get("login")
            if isinstance(author_obj, dict)
            else (author_obj if isinstance(author_obj, str) else None)
        )
        comments.append(
            {
                "id": comment.get("id") or "",
                "author": author_login or "unknown",
                "body": comment.get("body") or "",
                "createdAt": comment.get("createdAt") or "",
            }
        )

    raw_labels = data.get("labels") or []
    labels = []
    for lbl in raw_labels:
        if isinstance(lbl, dict) and lbl.get("name"):
            labels.append({"name": lbl["name"], "color": lbl.get("color") or ""})
        elif isinstance(lbl, str) and lbl:
            labels.append({"name": lbl, "color": ""})

    raw_assignees = data.get("assignees") or []
    assignees = []
    for assignee in raw_assignees:
        if isinstance(assignee, dict) and assignee.get("login"):
            assignees.append(assignee["login"])
        elif isinstance(assignee, str) and assignee:
            assignees.append(assignee)

    return {
        "state": (data.get("state") or "OPEN").upper(),
        "title": data.get("title") or "",
        "body": data.get("body") or "",
        "url": data.get("url") or "",
        "comments": comments,
        "labels": labels,
        "assignees": assignees,
    }


def add_issue_comment(repository: str, number: int, body: str) -> dict[str, Any]:
    """Post a new comment on a GitHub issue via gh CLI."""
    repo = validate_repository(repository)
    num = validate_issue_number(number)
    if not isinstance(body, str) or not body.strip():
        raise ValueError("Comment body is required")
    comment_body = body.strip()
    output = run_gh_text(
        ["issue", "comment", str(num), "--repo", repo, "--body", comment_body]
    )
    return {
        "ok": True,
        "repository": repo,
        "number": num,
        "url": output.strip(),
    }


def set_issue_state(repository: str, number: int, action: str) -> dict[str, Any]:
    """Close or reopen a GitHub issue via gh CLI."""
    repo = validate_repository(repository)
    num = validate_issue_number(number)
    if not isinstance(action, str):
        raise ValueError("action must be 'close' or 'reopen'")
    normalized_action = action.strip().lower()
    if normalized_action not in ("close", "reopen"):
        raise ValueError("action must be 'close' or 'reopen'")
    run_gh_text(["issue", normalized_action, str(num), "--repo", repo])
    return {
        "ok": True,
        "repository": repo,
        "number": num,
        "action": normalized_action,
        "state": "CLOSED" if normalized_action == "close" else "OPEN",
    }


def delete_issue(repository: str, number: int) -> dict[str, Any]:
    """Permanently delete a GitHub issue via gh CLI."""
    repo = validate_repository(repository)
    num = validate_issue_number(number)
    run_gh_text(["issue", "delete", str(num), "--repo", repo, "--yes"])
    return {
        "ok": True,
        "repository": repo,
        "number": num,
        "deleted": True,
    }


VALID_OPTION_COLORS = frozenset({
    "GRAY",
    "BLUE",
    "GREEN",
    "YELLOW",
    "ORANGE",
    "RED",
    "PINK",
    "PURPLE",
})

UPDATE_PROJECT_FIELD_MUTATION = """
mutation($fieldId: ID!, $options: [ProjectV2SingleSelectFieldOptionInput!]!) {
  updateProjectV2Field(
    input: {
      fieldId: $fieldId
      singleSelectOptions: $options
    }
  ) {
    projectV2Field {
      ... on ProjectV2SingleSelectField {
        id
        name
        options {
          id
          name
          color
          description
        }
      }
    }
  }
}
"""


def _find_status_field(project_info: dict[str, Any]) -> dict[str, Any]:
    fields = project_info.get("status_fields") or []
    for f in fields:
        if (f.get("name") or "").strip().lower() == "status":
            return f
    for f in fields:
        if f.get("options"):
            return f
    raise ValueError("No single-select Status field found in this project.")


def _serialize_option(opt: dict[str, Any]) -> dict[str, Any]:
    color = str(opt.get("color") or "GRAY").strip().upper()
    if color not in VALID_OPTION_COLORS:
        color = "GRAY"
    entry: dict[str, Any] = {
        "name": str(opt.get("name") or "").strip(),
        "color": color,
        "description": str(opt.get("description") or ""),
    }
    if opt.get("id"):
        entry["id"] = str(opt["id"])
    return entry


def add_status_column(
    owner: str | None,
    project_number: int,
    name: str,
    color: str = "GRAY",
    description: str = "",
) -> dict[str, Any]:
    """Add a new Status single-select option (column) to a GitHub Project v2."""
    clean_name = (name or "").strip()
    if not clean_name:
        raise ValueError("Column name is required.")

    clean_color = (color or "GRAY").strip().upper()
    if clean_color not in VALID_OPTION_COLORS:
        raise ValueError(f"Invalid column color '{color}'. Allowed: {', '.join(sorted(VALID_OPTION_COLORS))}.")

    clean_desc = str(description or "").strip()
    project_info = get_project_details(owner, project_number, use_cache=False)
    status_field = _find_status_field(project_info)
    existing = status_field.get("options") or []

    if any((opt.get("name") or "").strip().lower() == clean_name.lower() for opt in existing):
        raise ValueError(f"A column named '{clean_name}' already exists.")

    options_payload = [_serialize_option(opt) for opt in existing]
    options_payload.append({
        "name": clean_name,
        "color": clean_color,
        "description": clean_desc,
    })

    data = run_graphql_query(
        UPDATE_PROJECT_FIELD_MUTATION,
        {"fieldId": status_field["id"], "options": options_payload},
    )
    updated_field = (
        data.get("data", {})
        .get("updateProjectV2Field", {})
        .get("projectV2Field")
        or {}
    )
    updated_options = [
        {
            "id": opt.get("id"),
            "name": opt.get("name"),
            "color": opt.get("color") or "GRAY",
            "description": opt.get("description") or "",
        }
        for opt in updated_field.get("options") or []
    ]
    invalidate_project_details_cache(project_info["owner"], project_number)
    return {"ok": True, "options": updated_options}



def rename_status_column(
    owner: str | None,
    project_number: int,
    option_id: str | None,
    old_name: str | None,
    new_name: str,
) -> dict[str, Any]:
    """Rename an existing Status single-select option (column) while preserving its id."""
    clean_new = (new_name or "").strip()
    if not clean_new:
        raise ValueError("New column name is required.")

    project_info = get_project_details(owner, project_number, use_cache=False)
    status_field = _find_status_field(project_info)
    existing = status_field.get("options") or []

    target_idx = -1
    clean_old = (old_name or "").strip().lower()
    for idx, opt in enumerate(existing):
        if option_id and opt.get("id") == option_id:
            target_idx = idx
            break
    if target_idx == -1 and clean_old:
        for idx, opt in enumerate(existing):
            if (opt.get("name") or "").strip().lower() == clean_old:
                target_idx = idx
                break

    if target_idx == -1:
        raise ValueError("Target column not found in project Status field.")

    for idx, opt in enumerate(existing):
        if idx != target_idx and (opt.get("name") or "").strip().lower() == clean_new.lower():
            raise ValueError(f"A column named '{clean_new}' already exists.")

    options_payload = []
    for idx, opt in enumerate(existing):
        serialized = _serialize_option(opt)
        if idx == target_idx:
            serialized["name"] = clean_new
        options_payload.append(serialized)

    data = run_graphql_query(
        UPDATE_PROJECT_FIELD_MUTATION,
        {"fieldId": status_field["id"], "options": options_payload},
    )
    updated_field = (
        data.get("data", {})
        .get("updateProjectV2Field", {})
        .get("projectV2Field")
        or {}
    )
    updated_options = [
        {
            "id": opt.get("id"),
            "name": opt.get("name"),
            "color": opt.get("color") or "GRAY",
            "description": opt.get("description") or "",
        }
        for opt in updated_field.get("options") or []
    ]
    invalidate_project_details_cache(project_info["owner"], project_number)
    return {"ok": True, "options": updated_options}


def update_status_column_color(
    owner: str | None,
    project_number: int,
    option_id: str | None,
    old_name: str | None,
    color: str,
) -> dict[str, Any]:
    """Update the color of an existing Status single-select option while preserving its id."""
    clean_color = (color or "").strip().upper()
    if clean_color not in VALID_OPTION_COLORS:
        raise ValueError(f"Invalid column color '{color}'. Allowed: {', '.join(sorted(VALID_OPTION_COLORS))}.")

    project_info = get_project_details(owner, project_number, use_cache=False)
    status_field = _find_status_field(project_info)
    existing = status_field.get("options") or []

    target_idx = -1
    clean_old = (old_name or "").strip().lower()
    for idx, opt in enumerate(existing):
        if option_id and opt.get("id") == option_id:
            target_idx = idx
            break
    if target_idx == -1 and clean_old:
        for idx, opt in enumerate(existing):
            if (opt.get("name") or "").strip().lower() == clean_old:
                target_idx = idx
                break
    if target_idx == -1:
        raise ValueError("Target column not found in project Status field.")

    options_payload = []
    for idx, opt in enumerate(existing):
        serialized = _serialize_option(opt)
        if idx == target_idx:
            serialized["color"] = clean_color
        options_payload.append(serialized)

    data = run_graphql_query(
        UPDATE_PROJECT_FIELD_MUTATION,
        {"fieldId": status_field["id"], "options": options_payload},
    )
    updated_field = (
        data.get("data", {})
        .get("updateProjectV2Field", {})
        .get("projectV2Field")
        or {}
    )
    updated_options = [
        {
            "id": opt.get("id"),
            "name": opt.get("name"),
            "color": opt.get("color") or "GRAY",
            "description": opt.get("description") or "",
        }
        for opt in updated_field.get("options") or []
    ]
    invalidate_project_details_cache(project_info["owner"], project_number)
    return {"ok": True, "options": updated_options}


def reorder_status_columns(
    owner: str | None,
    project_number: int,
    ordered_option_ids: list[str],
) -> dict[str, Any]:
    """Reorder Status single-select options while preserving every existing option id."""
    if not isinstance(ordered_option_ids, list) or not ordered_option_ids:
        raise ValueError("ordered_option_ids must be a non-empty list.")

    project_info = get_project_details(owner, project_number, use_cache=False)
    status_field = _find_status_field(project_info)
    existing = status_field.get("options") or []
    by_id = {str(opt.get("id")): opt for opt in existing if opt.get("id")}

    reordered = []
    seen: set[str] = set()
    for opt_id in ordered_option_ids:
        key = str(opt_id)
        if key in by_id and key not in seen:
            reordered.append(_serialize_option(by_id[key]))
            seen.add(key)
    for opt in existing:
        key = str(opt.get("id") or "")
        if key not in seen:
            reordered.append(_serialize_option(opt))

    data = run_graphql_query(
        UPDATE_PROJECT_FIELD_MUTATION,
        {"fieldId": status_field["id"], "options": reordered},
    )
    updated_field = (
        data.get("data", {})
        .get("updateProjectV2Field", {})
        .get("projectV2Field")
        or {}
    )
    updated_options = [
        {
            "id": opt.get("id"),
            "name": opt.get("name"),
            "color": opt.get("color") or "GRAY",
            "description": opt.get("description") or "",
        }
        for opt in updated_field.get("options") or []
    ]
    invalidate_project_details_cache(project_info["owner"], project_number)
    return {"ok": True, "options": updated_options}


def delete_status_column(
    owner: str | None,
    project_number: int,
    option_id: str | None,
    name: str | None = None,
) -> dict[str, Any]:
    """Delete an existing Status single-select option from a GitHub Project v2."""
    project_info = get_project_details(owner, project_number, use_cache=False)
    status_field = _find_status_field(project_info)
    existing = status_field.get("options") or []
    if len(existing) <= 1:
        raise ValueError("Cannot delete the last remaining column in the project.")

    clean_name = (name or "").strip().lower()
    remaining = []
    removed = False
    for opt in existing:
        matches_id = bool(option_id and opt.get("id") == option_id)
        matches_name = bool(not option_id and clean_name and (opt.get("name") or "").strip().lower() == clean_name)
        if not removed and (matches_id or matches_name):
            removed = True
            continue
        remaining.append(_serialize_option(opt))

    if not removed:
        raise ValueError("Target column not found in project Status field.")

    data = run_graphql_query(
        UPDATE_PROJECT_FIELD_MUTATION,
        {"fieldId": status_field["id"], "options": remaining},
    )
    updated_field = (
        data.get("data", {})
        .get("updateProjectV2Field", {})
        .get("projectV2Field")
        or {}
    )
    updated_options = [
        {
            "id": opt.get("id"),
            "name": opt.get("name"),
            "color": opt.get("color") or "GRAY",
            "description": opt.get("description") or "",
        }
        for opt in updated_field.get("options") or []
    ]
    invalidate_project_details_cache(project_info["owner"], project_number)
    return {"ok": True, "options": updated_options}
