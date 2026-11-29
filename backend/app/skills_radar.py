import json
from functools import lru_cache
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CONTENT = ROOT / "content"

TRACK_SUBJECT = {
    "python": "python",
    "pega-bsa": "pega",
    "pega-csa": "pega",
    "agentic-ai": "agentic-ai",
    "cloud-devops": "cloud-devops",
    "dbt": "data-engineering",
}


@lru_cache(maxsize=1)
def _catalog_index() -> tuple[dict[str, list[str]], dict[str, str], dict[str, dict]]:
    lesson_skills: dict[str, list[str]] = {}
    lesson_titles: dict[str, str] = {}
    subject_skills: dict[str, set[str]] = {}
    for path in CONTENT.glob("subjects/*/modules/*/lessons/*.json"):
        data = json.loads(path.read_text())
        lesson_id = str(data.get("id") or "")
        if not lesson_id:
            continue
        skills = [str(item) for item in data.get("skillIds") or []]
        lesson_skills[lesson_id] = skills
        lesson_titles[lesson_id.casefold()] = lesson_id
        title = str(data.get("title") or "").casefold()
        if title:
            lesson_titles[title] = lesson_id
        subject_id = path.parents[3].name
        subject_skills.setdefault(subject_id, set()).update(skills)
    skill_meta: dict[str, dict] = {}
    skills_path = CONTENT / "taxonomy" / "skills.json"
    if skills_path.exists():
        for skill in json.loads(skills_path.read_text()):
            skill_meta[skill["id"]] = {"title": skill["title"], "area": skill["area"]}
    return lesson_skills, lesson_titles, {"skills": skill_meta, "subjects": subject_skills}


def radar_scores(*, quizzes: list[dict], capstones: list[dict]) -> list[dict]:
    lesson_skills, lesson_titles, extra = _catalog_index()
    skill_meta: dict[str, dict] = extra["skills"]
    subject_skills: dict[str, set[str]] = extra["subjects"]
    samples: dict[str, list[float]] = {}

    def add(skill_id: str, score: float) -> None:
        if skill_id not in skill_meta:
            return
        samples.setdefault(skill_id, []).append(score)

    for quiz in quizzes:
        topic = str(quiz.get("topic") or "")
        score = float(quiz.get("score") or 0)
        lesson_id = topic if topic in lesson_skills else lesson_titles.get(topic.casefold())
        if lesson_id:
            for skill_id in lesson_skills.get(lesson_id, []):
                add(skill_id, score)
        elif topic in skill_meta:
            add(topic, score)
    for capstone in capstones:
        if not capstone.get("passed"):
            continue
        subject_id = TRACK_SUBJECT.get(str(capstone.get("track") or ""))
        if subject_id is None:
            continue
        for skill_id in subject_skills.get(subject_id, set()):
            add(skill_id, float(capstone.get("score") or 0))
    rows = []
    for skill_id, scores in samples.items():
        meta = skill_meta[skill_id]
        rows.append(
            {
                "id": skill_id,
                "title": meta["title"],
                "area": meta["area"],
                "score": round(sum(scores) / len(scores), 4),
            }
        )
    rows.sort(key=lambda item: item["title"])
    return rows
