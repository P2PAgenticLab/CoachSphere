"""Validate a lesson and a 10-question bank from YAML or CSV. Nothing here writes files."""

from __future__ import annotations

import csv
import io
import re

import yaml

MIN_BODY = 1000
QUESTION_COUNT = 10
LESSON_ID = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


def parse_import(
    fmt: str,
    document: str,
    *,
    lesson_id: str | None = None,
    title: str | None = None,
    summary: str | None = None,
    body: str | None = None,
) -> tuple[dict | None, list[str]]:
    if fmt == "yaml":
        try:
            loaded = yaml.safe_load(document)
        except yaml.YAMLError as exc:
            return None, [f"YAML could not be read: {exc}"]
        if not isinstance(loaded, dict):
            return None, ["The YAML document must be a mapping."]
        data = loaded
    elif fmt == "csv":
        questions, errors = _questions_from_csv(document)
        if errors:
            return None, errors
        data = {
            "id": lesson_id or "",
            "title": title or "",
            "summary": summary or "",
            "body": body or "",
            "questions": questions,
        }
    else:
        return None, ["Choose yaml or csv."]
    return _validate(data)


def _validate(data: dict) -> tuple[dict | None, list[str]]:
    errors: list[str] = []
    lesson_id = str(data.get("id") or "").strip()
    title = str(data.get("title") or "").strip()
    summary = str(data.get("summary") or "").strip()
    body = str(data.get("body") or "").strip()
    if not LESSON_ID.match(lesson_id):
        errors.append("Lesson id must be lowercase words separated by dashes.")
    if len(title) < 3:
        errors.append("Title is required.")
    if len(summary) < 10:
        errors.append("Summary must be at least 10 characters.")
    if len(body) < MIN_BODY:
        errors.append(f"Body must be at least {MIN_BODY} characters.")
    raw_questions = data.get("questions")
    if not isinstance(raw_questions, list):
        errors.append("Questions must be a list.")
        raw_questions = []
    if len(raw_questions) != QUESTION_COUNT:
        errors.append(f"A bank needs exactly {QUESTION_COUNT} questions.")
    questions: list[dict] = []
    seen: set[str] = set()
    types: set[str] = set()
    for index, raw in enumerate(raw_questions, start=1):
        parsed, problem = _question(raw, index)
        if problem:
            errors.append(problem)
            continue
        assert parsed is not None
        if parsed["id"] in seen:
            errors.append(f"Question id {parsed['id']} is repeated.")
        seen.add(parsed["id"])
        types.add(parsed["type"])
        questions.append(parsed)
    if questions and "multiple_choice" not in types:
        errors.append("Include at least one multiple choice question.")
    if questions and "short_answer" not in types:
        errors.append("Include at least one short answer question.")
    if errors:
        return None, errors
    return {
        "id": lesson_id,
        "title": title,
        "summary": summary,
        "body": body,
        "quiz": {"questions": questions},
    }, []


def _question(raw: object, index: int) -> tuple[dict | None, str | None]:
    if not isinstance(raw, dict):
        return None, f"Question {index} must be a mapping."
    question_id = str(raw.get("id") or f"q{index}").strip()
    kind = str(raw.get("type") or "").strip()
    prompt = str(raw.get("prompt") or "").strip()
    explanation = str(raw.get("explanation") or "").strip()
    if not prompt or not explanation:
        return None, f"Question {index} needs a prompt and an explanation."
    if kind == "multiple_choice":
        choices = _choices(raw.get("choices"))
        answer = str(raw.get("answer") or "").strip()
        if len(choices) < 2:
            return None, f"Question {index} needs at least two choices."
        if answer not in {choice["id"] for choice in choices}:
            return None, f"Question {index} answer is not one of the choices."
        return {
            "id": question_id,
            "type": "multiple_choice",
            "prompt": prompt,
            "choices": choices,
            "correctChoiceId": answer,
            "explanation": explanation,
        }, None
    if kind == "short_answer":
        keywords = raw.get("keywords") or []
        if isinstance(keywords, str):
            keywords = [part.strip() for part in keywords.split("|") if part.strip()]
        if not isinstance(keywords, list) or len([item for item in keywords if str(item).strip()]) < 2:
            return None, f"Question {index} needs at least two keywords."
        return {
            "id": question_id,
            "type": "short_answer",
            "prompt": prompt,
            "keywords": [str(item).strip() for item in keywords if str(item).strip()],
            "explanation": explanation,
        }, None
    return None, f"Question {index} type must be multiple_choice or short_answer."


def _choices(raw: object) -> list[dict]:
    if not isinstance(raw, list):
        return []
    choices = []
    for index, item in enumerate(raw):
        if isinstance(item, str):
            choices.append({"id": chr(ord("a") + index), "text": item.strip()})
        elif isinstance(item, dict) and item.get("text"):
            choices.append({"id": str(item.get("id") or chr(ord("a") + index)), "text": str(item["text"]).strip()})
    return [choice for choice in choices if choice["text"]]


def _questions_from_csv(document: str) -> tuple[list[dict], list[str]]:
    try:
        rows = list(csv.DictReader(io.StringIO(document)))
    except csv.Error as exc:
        return [], [f"CSV could not be read: {exc}"]
    if not rows:
        return [], ["The CSV has no questions."]
    questions = []
    for index, row in enumerate(rows, start=1):
        kind = (row.get("type") or "").strip()
        choices = []
        for key in ("a", "b", "c", "d"):
            text = (row.get(key) or "").strip()
            if text:
                choices.append({"id": key, "text": text})
        keywords = [part.strip() for part in (row.get("keywords") or "").split("|") if part.strip()]
        questions.append(
            {
                "id": (row.get("id") or f"q{index}").strip(),
                "type": kind,
                "prompt": (row.get("prompt") or "").strip(),
                "choices": choices,
                "answer": (row.get("answer") or "").strip(),
                "keywords": keywords,
                "explanation": (row.get("explanation") or "").strip(),
            }
        )
    return questions, []


def preview_of(lesson: dict) -> dict:
    questions = lesson["quiz"]["questions"]
    return {
        "id": lesson["id"],
        "title": lesson["title"],
        "summary": lesson["summary"],
        "bodyCharacters": len(lesson["body"]),
        "questionCount": len(questions),
        "prompts": [question["prompt"] for question in questions],
    }
