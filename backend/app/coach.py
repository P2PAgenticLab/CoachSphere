import re

from app.content import Catalog, Lesson, Question, Track


def coach_reply(
    catalog: Catalog,
    *,
    display_name: str,
    track_id: str,
    subject_id: str | None,
    lesson_id: str | None,
    completed_ids: list[str],
    history: list[dict],
    plan: dict | None,
    retrieved: str = "",
) -> str:
    track = catalog.track(track_id)
    if track is None:
        return "Choose a learner track before we start."
    lesson = catalog.lesson(subject_id, lesson_id) if subject_id and lesson_id else None
    if lesson and lesson.status != "published":
        lesson = None
    name = display_name.strip() or "there"
    last_user = next((item["text"] for item in reversed(history) if item["role"] == "user"), "")
    previous = next((item["text"] for item in reversed(history) if item["role"] == "assistant"), "")
    intent = classify_intent(last_user)
    opener = track_opener(track, name)

    if lesson and "Reply with the letter" in previous and intent != "quiz" and looks_like_choice(last_user):
        return grade_choice(lesson, last_user, opener)
    if re.search(r"\b(skill plan|my plan|what should i (study|learn) next)\b", last_user, re.I):
        if not plan:
            return (
                f"{opener} You do not have a skill plan yet. Open Plan, pick a goal such as the "
                "dbt fundamentals module, and I will coach the current step."
            )
        current = plan.get("currentTitle")
        remaining = int(plan.get("remainingPublished") or 0)
        current_text = f"The current step is {current}." if current else "The published steps are done."
        noun = "lesson" if remaining == 1 else "lessons"
        return (
            f"{opener} Your plan is “{plan.get('goalTitle', 'your plan')}.” {current_text} "
            f"{remaining} published {noun} still ahead."
        )
    if intent == "progress":
        published = len(catalog.published_lessons())
        parts = [
            opener,
            f"You have marked {len(completed_ids)} of {published} published lessons complete.",
        ]
        if plan and plan.get("currentTitle"):
            parts.append(f"Your plan’s current step is {plan['currentTitle']}.")
        if lesson:
            if lesson.exercise:
                parts.append(f"You are on “{lesson.title}.” This one has an exercise, so I will hint rather than hand you the finished SQL.")
            else:
                parts.append(f"You are on “{lesson.title}.” Ask me to quiz you when you want to check it.")
        else:
            parts.append("Open a lesson from the data engineering subject when you want to go deeper.")
        return " ".join(parts)
    if intent == "example":
        return example_reply(lesson, opener)
    if intent == "quiz":
        return ask_question(lesson, opener, last_user)
    if lesson and lesson.exercise and intent in {"solution", "hint"}:
        return hint(lesson, track, opener)
    if lesson:
        explanation = explain(lesson, track, opener, intent)
        if retrieved and intent == "explain":
            return f"{explanation} Related note from the library: {retrieved}"
        return explanation
    return " ".join(
        [
            opener,
            "Phase 1 is data engineering with dbt and Snowflake. The written modules cover dbt models, ref and source, materializations, tests, docs, and the Snowflake pieces you need to run that work: warehouses, databases and schemas, roles, loading, and time travel.",
            "Open a lesson and I will stay with that page.",
        ]
    )


def classify_intent(text: str) -> str:
    value = text.lower()
    if re.search(r"\b(worked example|walk me through|show me how|show an example)\b", value):
        return "example"
    if re.search(r"\b(quiz|test me|question me|check my understanding|another question)\b", value):
        return "quiz"
    if re.search(r"\b(my progress|how far|where am i|what have i finished)\b", value):
        return "progress"
    if re.search(r"\b(hint|nudge|clue|i'm stuck|im stuck|without the answer)\b", value):
        return "hint"
    if re.search(
        r"\b(the answer|the solution|full (query|sql|model)|write the (sql|query|model)|just (tell|give|show) me|complete (the )?(model|query|sql))\b",
        value,
    ):
        return "solution"
    return "explain"


def track_opener(track: Track, name: str) -> str:
    if track.id == "employee":
        return f"{name}, I'll keep this at the bar we use on a P2P delivery."
    if track.id == "client":
        return f"{name}, I'll stay with your team's tables and skip consultant shorthand."
    return f"{name}, I'll go one step at a time and point out what interviewers usually ask."


def hint(lesson: Lesson, track: Track, opener: str) -> str:
    task = extract_try_this(lesson.body)
    task_line = f"Work from this task: {task}" if task else f"Use the objectives: {lesson.objectives[0]}"
    return " ".join(
        [
            opener,
            f"“{lesson.title}” is an exercise, so I will not write the finished answer.",
            track.scenario,
            task_line,
            f"A useful next move: {lesson.objectives[0]} Which part of that is still fuzzy?",
        ]
    )


def explain(lesson: Lesson, track: Track, opener: str, intent: str) -> str:
    note = lesson.track_notes.get(track.id, "")
    close = (
        f"If you want to check it, ask me to quiz you on {lesson.title}."
        if intent == "explain"
        else "Tell me which sentence you want to unpack."
    )
    return " ".join([opener, note, first_paragraph(lesson.body), close])


def example_reply(lesson: Lesson | None, opener: str) -> str:
    if lesson is None:
        return f"{opener} Open a published lesson first. A worked example has to come from the page you have open."
    section = extract_worked_example(lesson.body)
    if not section:
        return (
            f"{opener} “{lesson.title}” does not have a worked example section yet. "
            "Ask me to quiz you, or ask me to explain the opening of the page."
        )
    return " ".join(
        [
            opener,
            f"Worked example from “{lesson.title}”. This is a walk-through, not the quiz key.",
            section,
            "Tell me which line you want to change, or ask me to quiz you.",
        ]
    )


def extract_worked_example(body: str) -> str:
    match = re.search(r"^## Worked example\s*$([\s\S]*?)(?=^## |\Z)", body, re.M)
    if not match:
        return ""
    return re.sub(r"\s+", " ", match.group(1)).strip()


def ask_question(lesson: Lesson | None, opener: str, text: str) -> str:
    if lesson is None:
        return f"{opener} Open a published lesson first. I quiz from the lesson on the page."
    multiple = [question for question in lesson.questions if question.type == "multiple_choice"]
    index = 1 if re.search(r"\banother\b|\bnext\b", text, re.I) else 0
    question = multiple[index] if index < len(multiple) else (multiple[0] if multiple else (lesson.questions[0] if lesson.questions else None))
    if question is None:
        return f"{opener} This lesson does not have a quiz yet."
    if question.type == "short_answer":
        return f"{opener} Short answer, from “{lesson.title}”: {question.prompt}"
    letters = [f"{chr(65 + i)}. {choice.text}" for i, choice in enumerate(question.choices)]
    return "\n".join([f"{opener} Question from “{lesson.title}”:", question.prompt, *letters, "Reply with the letter."])


def grade_choice(lesson: Lesson, text: str, opener: str) -> str:
    question = next((item for item in lesson.questions if item.type == "multiple_choice"), None)
    if question is None:
        return f"{opener} I do not have a multiple choice question on this lesson to score."
    selected = _selected_choice(question, text)
    if selected is None:
        return f"{opener} Reply with A, B, C, or D and I will mark that question."
    if selected.id == question.correct_choice_id:
        verdict = "Yes. That choice holds."
    else:
        verdict = "Not quite. That choice does not hold."
    return " ".join([opener, verdict, question.explanation, "The quiz on this page scores the full set, including the short answer."])


def _selected_choice(question: Question, text: str):
    letter = text.strip()[:1].upper()
    if re.fullmatch(r"[A-D]", text.strip(), re.I):
        index = ord(letter) - 65
        if 0 <= index < len(question.choices):
            return question.choices[index]
        return None
    lowered = text.lower()
    for choice in question.choices:
        if choice.text.lower()[:24] in lowered:
            return choice
    return None


def looks_like_choice(text: str) -> bool:
    return bool(re.fullmatch(r"[A-D][.)]?", text.strip(), re.I) or len(text.strip()) < 280)


def extract_try_this(body: str) -> str:
    match = re.search(r"try this\s*\n+([\s\S]+?)(\n#{1,3} |\n$|$)", body, re.I)
    if not match:
        return ""
    return re.sub(r"\s+", " ", match.group(1)).strip()[:420]


def first_paragraph(body: str) -> str:
    for block in re.split(r"\n\s*\n", body):
        text = block.strip()
        if text and not text.startswith("#") and not text.startswith("```"):
            return re.sub(r"\s+", " ", text)[:700]
    return ""


def build_plan(catalog: Catalog, goal_id: str, track_id: str, completed_ids: list[str]) -> dict:
    subject_id, _, module_id = goal_id.partition(":")
    subject = next((item for item in catalog.subjects if item.id == (subject_id or goal_id)), None)
    if subject is None:
        raise KeyError(goal_id)
    modules = subject.modules
    if module_id:
        modules = [module for module in modules if module.id == module_id]
        if not modules:
            raise KeyError(goal_id)
    goal_title = modules[0].title if module_id else f"{subject.title} path"
    completed = set(completed_ids)
    current_assigned = False
    steps = []
    for module in modules:
        for lesson in module.lessons:
            if lesson.status == "outlined":
                state = "outlined"
            elif lesson.id in completed:
                state = "done"
            elif not current_assigned:
                state = "current"
                current_assigned = True
            else:
                state = "upcoming"
            steps.append(
                {
                    "id": f"{lesson.subject_id}/{lesson.id}",
                    "subjectId": lesson.subject_id,
                    "moduleId": lesson.module_id,
                    "lessonId": lesson.id,
                    "title": lesson.title,
                    "summary": lesson.summary,
                    "state": state,
                    "durationMinutes": lesson.duration_minutes,
                }
            )
    return {"goalId": goal_id, "goalTitle": goal_title, "trackId": track_id, "steps": steps}
