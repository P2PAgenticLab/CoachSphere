import re

from app.content import Question

PASS_RATIO = 2 / 3


def grade_answer(question: Question, answer: str) -> dict:
    if question.type == "multiple_choice":
        correct = answer == question.correct_choice_id
        return {
            "questionId": question.id,
            "correct": correct,
            "score": 1 if correct else 0,
            "feedback": "That choice matches the idea this question is checking."
            if correct
            else "That choice does not hold.",
            "explanation": question.explanation,
        }
    keywords = question.keywords
    normalized = re.sub(r"\s+", " ", re.sub(r"[`'\"']", "", answer.lower())).strip()
    squeezed = re.sub(r"\s+", "", normalized)
    if not normalized:
        matched: list[str] = []
    else:
        matched = []
        for keyword in keywords:
            key_norm = re.sub(r"\s+", " ", keyword.lower()).strip()
            key_squeezed = re.sub(r"\s+", "", key_norm)
            if key_norm in normalized or key_squeezed in squeezed:
                matched.append(keyword)
    score = round(len(matched) / len(keywords), 2) if keywords else 0
    correct = score >= PASS_RATIO
    missing = [keyword for keyword in keywords if keyword not in matched]
    if not normalized:
        feedback = "This answer is blank. Put down a first attempt, even if you are unsure."
    elif not matched:
        feedback = f"This does not cover the ideas the rubric is looking for yet: {', '.join(missing)}."
    elif missing:
        feedback = f"You covered {', '.join(matched)}. Still missing: {', '.join(missing)}."
    else:
        feedback = "That covers the ideas this question is checking."
    return {
        "questionId": question.id,
        "correct": correct,
        "score": score,
        "feedback": feedback,
        "explanation": question.explanation,
        "sampleAnswer": question.sample_answer,
    }


def grade_quiz(questions: list[Question], answers: dict[str, str]) -> dict:
    results = [grade_answer(question, answers.get(question.id, "")) for question in questions]
    correct = sum(1 for result in results if result["correct"])
    total = len(results)
    return {
        "results": results,
        "correct": correct,
        "total": total,
        "passed": total > 0 and correct / total >= PASS_RATIO,
        "grader": "heuristic",
    }
