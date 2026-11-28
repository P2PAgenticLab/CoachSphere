import json
from dataclasses import dataclass, field
from functools import lru_cache
from pathlib import Path

from app.config import get_settings


@dataclass
class Choice:
    id: str
    text: str


@dataclass
class Question:
    id: str
    type: str
    prompt: str
    choices: list[Choice] = field(default_factory=list)
    correct_choice_id: str = ""
    scenario: str = ""
    explanation: str = ""
    rubric: str = ""
    sample_answer: str = ""
    keywords: list[str] = field(default_factory=list)


@dataclass
class Lesson:
    id: str
    title: str
    summary: str
    subject_id: str
    module_id: str
    duration_minutes: int
    exercise: bool
    status: str
    objectives: list[str]
    track_notes: dict[str, str]
    body: str
    questions: list[Question]


@dataclass
class Module:
    id: str
    title: str
    summary: str
    status: str
    lessons: list[Lesson]


@dataclass
class Subject:
    id: str
    title: str
    summary: str
    status: str
    order: int
    modules: list[Module]


@dataclass
class Track:
    id: str
    name: str
    audience: str
    summary: str
    tone: str
    example_style: str
    scenario: str


@dataclass
class Catalog:
    tracks: list[Track]
    subjects: list[Subject]

    def track(self, track_id: str) -> Track | None:
        return next((item for item in self.tracks if item.id == track_id), None)

    def lesson(self, subject_id: str, lesson_id: str) -> Lesson | None:
        subject = next((item for item in self.subjects if item.id == subject_id), None)
        if not subject:
            return None
        for module in subject.modules:
            for lesson in module.lessons:
                if lesson.id == lesson_id:
                    return lesson
        return None

    def published_lessons(self) -> list[Lesson]:
        return [
            lesson
            for subject in self.subjects
            for module in subject.modules
            for lesson in module.lessons
            if lesson.status == "published"
        ]


def load_catalog(root: Path | None = None) -> Catalog:
    content = root or get_settings().content_path()
    tracks = [
        Track(
            id=item["id"],
            name=item["name"],
            audience=item["audience"],
            summary=item["summary"],
            tone=item["tone"],
            example_style=item["exampleStyle"],
            scenario=item["scenario"],
        )
        for item in json.loads((content / "tracks.json").read_text())
    ]
    subjects: list[Subject] = []
    for directory in sorted((content / "subjects").iterdir()):
        if not directory.is_dir():
            continue
        raw = json.loads((directory / "subject.json").read_text())
        if raw["status"] == "outlined":
            subjects.append(_outlined_subject(raw))
        else:
            subjects.append(_published_subject(directory, raw))
    subjects.sort(key=lambda item: item.order)
    return Catalog(tracks=tracks, subjects=subjects)


def _outlined_subject(raw: dict) -> Subject:
    modules = []
    for module in raw["modules"]:
        lessons = [
            Lesson(
                id=lesson["id"],
                title=lesson["title"],
                summary=lesson["summary"],
                subject_id=raw["id"],
                module_id=module["id"],
                duration_minutes=lesson.get("durationMinutes", 20),
                exercise=bool(lesson.get("exercise", False)),
                status="outlined",
                objectives=[],
                track_notes={},
                body="",
                questions=[],
            )
            for lesson in module["lessons"]
        ]
        modules.append(
            Module(id=module["id"], title=module["title"], summary=module["summary"], status="outlined", lessons=lessons)
        )
    return Subject(
        id=raw["id"],
        title=raw["title"],
        summary=raw["summary"],
        status="outlined",
        order=raw["order"],
        modules=modules,
    )


def _published_subject(directory: Path, raw: dict) -> Subject:
    modules = []
    for folder in raw["modules"]:
        module_dir = directory / "modules" / folder
        module = json.loads((module_dir / "module.json").read_text())
        lessons = []
        if module["status"] == "outlined":
            for lesson in module["lessons"]:
                lessons.append(
                    Lesson(
                        id=lesson["id"],
                        title=lesson["title"],
                        summary=lesson["summary"],
                        subject_id=raw["id"],
                        module_id=module["id"],
                        duration_minutes=lesson.get("durationMinutes", 20),
                        exercise=bool(lesson.get("exercise", False)),
                        status="outlined",
                        objectives=[],
                        track_notes={},
                        body="",
                        questions=[],
                    )
                )
        else:
            for lesson_id in module["lessons"]:
                meta = json.loads((module_dir / "lessons" / f"{lesson_id}.json").read_text())
                body = (module_dir / "lessons" / f"{lesson_id}.md").read_text()
                lessons.append(_published_lesson(raw["id"], module["id"], meta, body))
        modules.append(
            Module(
                id=module["id"],
                title=module["title"],
                summary=module["summary"],
                status=module["status"],
                lessons=lessons,
            )
        )
    return Subject(
        id=raw["id"],
        title=raw["title"],
        summary=raw["summary"],
        status="published",
        order=raw["order"],
        modules=modules,
    )


def _published_lesson(subject_id: str, module_id: str, meta: dict, body: str) -> Lesson:
    questions = []
    for question in meta["quiz"]["questions"]:
        questions.append(
            Question(
                id=question["id"],
                type=question["type"],
                prompt=question["prompt"],
                choices=[Choice(id=choice["id"], text=choice["text"]) for choice in question.get("choices", [])],
                correct_choice_id=question.get("correctChoiceId", ""),
                scenario=question.get("scenario", ""),
                explanation=question.get("explanation", ""),
                rubric=question.get("rubric", ""),
                sample_answer=question.get("sampleAnswer", ""),
                keywords=question.get("keywords", []),
            )
        )
    return Lesson(
        id=meta["id"],
        title=meta["title"],
        summary=meta["summary"],
        subject_id=subject_id,
        module_id=module_id,
        duration_minutes=meta["durationMinutes"],
        exercise=meta["exercise"],
        status="published",
        objectives=meta["objectives"],
        track_notes=meta["trackNotes"],
        body=body,
        questions=questions,
    )


@lru_cache
def get_catalog() -> Catalog:
    return load_catalog()


def public_lesson(lesson: Lesson) -> dict:
    questions = []
    for question in lesson.questions:
        if question.type in {"multiple_choice", "scenario", "multi_select"}:
            payload = {
                "id": question.id,
                "type": question.type,
                "prompt": question.prompt,
                "choices": [{"id": choice.id, "text": choice.text} for choice in question.choices],
            }
            if question.scenario:
                payload["scenario"] = question.scenario
            questions.append(payload)
        else:
            questions.append({"id": question.id, "type": question.type, "prompt": question.prompt})
    return {
        "id": lesson.id,
        "title": lesson.title,
        "summary": lesson.summary,
        "subjectId": lesson.subject_id,
        "moduleId": lesson.module_id,
        "durationMinutes": lesson.duration_minutes,
        "exercise": lesson.exercise,
        "status": lesson.status,
        "objectives": lesson.objectives,
        "trackNotes": lesson.track_notes,
        "body": lesson.body,
        "quiz": questions,
    }


def catalog_payload(catalog: Catalog) -> dict:
    return {
        "tracks": [
            {
                "id": track.id,
                "name": track.name,
                "audience": track.audience,
                "summary": track.summary,
                "tone": track.tone,
                "exampleStyle": track.example_style,
                "scenario": track.scenario,
            }
            for track in catalog.tracks
        ],
        "subjects": [
            {
                "id": subject.id,
                "title": subject.title,
                "summary": subject.summary,
                "status": subject.status,
                "modules": [
                    {
                        "id": module.id,
                        "title": module.title,
                        "summary": module.summary,
                        "status": module.status,
                        "lessons": [
                            {
                                "id": lesson.id,
                                "title": lesson.title,
                                "summary": lesson.summary,
                                "status": lesson.status,
                                "exercise": lesson.exercise,
                                "durationMinutes": lesson.duration_minutes,
                                "subjectId": lesson.subject_id,
                                "moduleId": lesson.module_id,
                            }
                            for lesson in module.lessons
                        ],
                    }
                    for module in subject.modules
                ],
            }
            for subject in catalog.subjects
        ],
    }
