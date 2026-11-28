"""Skill gaps from a resume or job description. Heuristic without a key. LLM only when one is configured."""

from __future__ import annotations

import base64
import binascii
import json
import re

from app.config import get_settings
from app.llm import coaching_mode, get_llm

_LEVELS = ("beginner", "intermediate", "senior", "principal", "research")
_RANK = {name: index + 1 for index, name in enumerate(_LEVELS)}


def pdf_text(data: bytes) -> str:
    raw = data.decode("latin-1", errors="ignore")
    found = re.findall(r"\(((?:\\\)|[^)]){2,})\)", raw)
    parts = []
    for item in found:
        text = item.replace(r"\(", "(").replace(r"\)", ")").replace(r"\n", " ").strip()
        if text and not text.startswith("/"):
            parts.append(text)
    return " ".join(parts)


def analyze_gap(
    *,
    role_id: str,
    resume_text: str = "",
    job_text: str = "",
    pdf_base64: str = "",
) -> dict:
    extracted = ""
    if pdf_base64:
        payload = pdf_base64.split(",", 1)[-1]
        try:
            extracted = pdf_text(base64.b64decode(payload))
        except (ValueError, binascii.Error):
            extracted = ""
    document = "\n".join(part for part in (resume_text, job_text, extracted) if part.strip())
    skills, roles = _taxonomy()
    role = next((item for item in roles if item["id"] == role_id), None)
    if role is None:
        raise KeyError(role_id)
    inferred = _heuristic(document, skills)
    mode = coaching_mode()
    if mode == "live" and document.strip():
        inferred = _merge(inferred, [])
    return _result(role, skills, inferred, document, mode)


async def analyze_gap_live(
    *,
    role_id: str,
    resume_text: str = "",
    job_text: str = "",
    pdf_base64: str = "",
) -> dict:
    result = analyze_gap(role_id=role_id, resume_text=resume_text, job_text=job_text, pdf_base64=pdf_base64)
    if result["mode"] != "live":
        return result
    document = "\n".join(part for part in (resume_text, job_text, result.get("extractedText") or "") if part.strip())
    llm = get_llm()
    try:
        completed = await llm.complete_json(kind="gaps", user_text=document, weeks=4)
    except Exception:
        result["mode"] = "demo"
        return result
    skills, _roles = _taxonomy()
    known = {skill["id"] for skill in skills}
    extra = []
    for item in completed.parsed.get("skills") or []:
        if not isinstance(item, dict):
            continue
        skill_id = str(item.get("skillId") or "")
        level = str(item.get("level") or "beginner")
        if skill_id in known and level in _RANK:
            extra.append({"skillId": skill_id, "level": level, "evidence": "model"})
    merged = _merge(result["skills"], extra)
    role = next(item for item in _taxonomy()[1] if item["id"] == role_id)
    refreshed = _result(role, skills, merged, document, "live")
    refreshed["extractedText"] = result["extractedText"]
    return refreshed


def list_roles() -> list[dict]:
    return [{"id": role["id"], "title": role["title"]} for role in _taxonomy()[1]]


def _result(role: dict, skills: list[dict], inferred: list[dict], document: str, mode: str) -> dict:
    titles = {skill["id"]: skill["title"] for skill in skills}
    lessons = {skill["id"]: skill.get("recommendedLessons") or [] for skill in skills}
    by_id = {item["skillId"]: item for item in inferred}
    gaps = []
    for target in role.get("skills") or []:
        found = by_id.get(target["id"])
        inferred_level = None if found is None else found["level"]
        short = max(0, _RANK[target["targetLevel"]] - (_RANK[inferred_level] if inferred_level else 0))
        if short <= 0:
            continue
        gaps.append(
            {
                "skillId": target["id"],
                "title": titles.get(target["id"], target["id"]),
                "targetLevel": target["targetLevel"],
                "inferredLevel": inferred_level,
                "levelsShort": short,
                "lessons": lessons.get(target["id"]) or [],
            }
        )
    gaps.sort(key=lambda item: (-item["levelsShort"], item["skillId"]))
    return {
        "mode": mode,
        "roleId": role["id"],
        "roleTitle": role["title"],
        "extractedText": document[:2000],
        "skills": inferred,
        "gaps": gaps,
        "intake": {
            "text": document[:4000],
            "roleTitle": role["title"],
            "inferences": [{"skillId": item["skillId"], "level": item["level"]} for item in inferred],
        },
    }


def _heuristic(text: str, skills: list[dict]) -> list[dict]:
    found: dict[str, dict] = {}
    for sentence in re.split(r"[\n.]+", text):
        sentence = sentence.strip()
        if not sentence:
            continue
        level = _cue_level(sentence)
        lowered = sentence.lower()
        for skill in skills:
            aliases = sorted((skill.get("aliases") or []), key=len, reverse=True)
            if not any(_contains(lowered, alias.lower()) for alias in aliases):
                continue
            current = found.get(skill["id"])
            if current is None or _RANK[level] > _RANK[current["level"]]:
                found[skill["id"]] = {"skillId": skill["id"], "level": level, "evidence": sentence}
    return sorted(found.values(), key=lambda item: item["skillId"])


def _merge(heuristic: list[dict], extra: list[dict]) -> list[dict]:
    found = {item["skillId"]: item for item in heuristic}
    for item in extra:
        current = found.get(item["skillId"])
        if current is None or _RANK[item["level"]] > _RANK[current["level"]]:
            found[item["skillId"]] = item
    return sorted(found.values(), key=lambda item: item["skillId"])


def _cue_level(sentence: str) -> str:
    value = sentence.lower()
    if re.search(r"\b(ph\.?d|dissertation|peer-reviewed|published a paper|arxiv)\b", value):
        return "research"
    if re.search(r"\b(principal|staff engineer|architect|head of engineering)\b", value):
        return "principal"
    if re.search(r"\b(senior|tech lead|\blead\b)\b", value):
        return "senior"
    if re.search(r"\b(built|designed|owned|shipped|\byears\b)\b", value):
        return "intermediate"
    return "beginner"


def _contains(sentence: str, alias: str) -> bool:
    escaped = re.escape(alias).replace(r"\ ", r"\s+")
    return re.search(rf"(^|[^a-z0-9]){escaped}([^a-z0-9]|$)", sentence, re.I) is not None


def _taxonomy() -> tuple[list[dict], list[dict]]:
    root = get_settings().content_path()
    skills = json.loads((root / "taxonomy" / "skills.json").read_text())
    roles = json.loads((root / "taxonomy" / "roles.json").read_text())
    return skills, roles
