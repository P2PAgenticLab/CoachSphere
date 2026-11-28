import json
from pathlib import Path


def load_academy(content_root: Path) -> list[dict]:
    payload = json.loads((content_root / "catalog" / "pega-academy.json").read_text())
    required = {"id", "name", "url", "durationHours", "level", "roles"}
    for course in payload:
        missing = required - set(course)
        if missing:
            raise ValueError(f"Academy course {course.get('id')} is missing {sorted(missing)}")
        if not str(course["url"]).startswith("https://academy.pega.com/"):
            raise ValueError(f"Academy course {course['id']} is not an academy.pega.com URL")
    return payload


def courses_for_role(courses: list[dict], role_id: str) -> list[dict]:
    return [course for course in courses if role_id in course["roles"]]
