"""Month 2 plans open after the month 1 certificate and use advanced lessons."""

from __future__ import annotations

import json
import re
from datetime import date, timedelta
from pathlib import Path

MONTH2_CERTIFICATES = {
    "pega-bsa": "P2P Agentic AI — Pega BSA Certificate",
    "python-developer": "P2P Agentic AI — Python Certificate",
    "pega-csa": "P2P Agentic AI — Pega CSA Certificate",
    "backend-api-engineer": "P2P Agentic AI — Python Certificate",
    "ai-engineer": "P2P Agentic AI — Agentic AI Certificate",
    "pega-cssa": "P2P Agentic AI — Pega CSSA Certificate",
    "pega-lsa": "P2P Agentic AI — Pega LSA Certificate",
    "cloud-devops-engineer": "P2P Agentic AI — Cloud and DevOps Certificate",
    "data-engineer": "P2P Agentic AI — dbt Certificate",
}

WEEKDAYS = ("Mon", "Tue", "Wed", "Thu", "Fri")


def month2_title(role: str) -> str:
    titles = {
        "pega-bsa": "Month 2 — Pega BSA",
        "python-developer": "Month 2 — Python developer",
        "pega-csa": "Month 2 — Pega CSA",
        "backend-api-engineer": "Month 2 — Python backend",
        "ai-engineer": "Month 2 — AI engineer",
        "pega-cssa": "Month 2 — Pega CSSA",
        "pega-lsa": "Month 2 — Pega LSA",
        "cloud-devops-engineer": "Month 2 — Cloud/DevOps",
        "data-engineer": "Month 2 — Analytics engineer",
    }
    if role not in titles:
        raise KeyError(role)
    return titles[role]


def _role_skills(content: Path, role: str) -> set[str]:
    roles = json.loads((content / "taxonomy" / "roles.json").read_text())
    found = next((item for item in roles if item["id"] == role), None)
    if found is None:
        return set()
    return {skill["id"] for skill in found["skills"]}


def _advanced_lessons(content: Path, skills: set[str]) -> tuple[list[str], list[str], list[str]]:
    learn: list[str] = []
    checkpoints: list[str] = []
    finals: list[str] = []
    subjects = content / "subjects"
    if not subjects.is_dir():
        return learn, checkpoints, finals
    for lesson_file in sorted(subjects.glob("*/modules/*/lessons/*.json")):
        data = json.loads(lesson_file.read_text())
        if data.get("planMonth") != 2:
            continue
        if not skills.intersection(data.get("skillIds") or []):
            continue
        title = str(data["title"])
        lesson_id = str(data["id"])
        is_final = bool(re.search(r"\bfinal\b", lesson_id, re.I) or re.search(r"\bfinal\b", title, re.I))
        if data.get("checkpoint"):
            checkpoints.append(title)
        elif is_final:
            finals.append(title)
        else:
            learn.append(title)
    return learn, checkpoints, finals


def _next_monday(start: date) -> date:
    return start + timedelta(days=(7 - start.weekday()) % 7)


def build_month2_days(learn: list[str], checkpoints: list[str], finals: list[str], start: date) -> list[dict]:
    focus = learn + checkpoints
    if not focus:
        focus = ["Advanced practice"]
    enough_learn = len(learn) >= 16
    enough_checks = len(checkpoints) >= 4
    days: list[dict] = []
    cursor = _next_monday(start)
    learn_index = 0
    check_index = 0
    session = 0
    for week in range(1, 5):
        for weekday in WEEKDAYS:
            checkpoint = weekday == "Fri"
            if not checkpoint and enough_learn:
                topic = learn[learn_index]
                learn_index += 1
            elif checkpoint and enough_checks:
                topic = checkpoints[check_index]
                check_index += 1
            else:
                topic = focus[(session + week) % len(focus)]
            days.append(
                {
                    "id": f"m2-w{week}-{weekday.lower()}",
                    "title": f"Week {week} checkpoint: {topic}" if checkpoint else topic,
                    "topic": topic,
                    "date": cursor.isoformat(),
                    "kind": "checkpoint" if checkpoint else "learn",
                    "completed": False,
                }
            )
            cursor += timedelta(days=1)
            session += 1
        cursor += timedelta(days=2)
    final_topic = finals[0] if finals else "Final assessment"
    days.append(
        {
            "id": "m2-final",
            "title": final_topic,
            "topic": final_topic,
            "date": cursor.isoformat(),
            "kind": "final",
            "completed": False,
        }
    )
    return days


def month2_plan(content: Path, role: str, start: date | None = None) -> dict:
    if role not in MONTH2_CERTIFICATES:
        raise KeyError(role)
    skills = _role_skills(content, role)
    learn, checkpoints, finals = _advanced_lessons(content, skills)
    days = build_month2_days(learn, checkpoints, finals, start or date.today())
    learn_days = [day for day in days if day["kind"] == "learn"]
    check_days = [day for day in days if day["kind"] == "checkpoint"]
    distinct = len(learn) >= 16 and len({day["topic"] for day in learn_days}) == 16 and len({day["topic"] for day in check_days}) == 4
    return {
        "role": role,
        "title": month2_title(role),
        "certificate": MONTH2_CERTIFICATES[role],
        "distinct": distinct,
        "days": days,
    }
