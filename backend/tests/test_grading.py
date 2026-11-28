from app.content import Choice, Question
from app.grading import grade_quiz


def test_daily_quiz_returns_an_explanation_and_fails_under_seventy_percent():
    questions = [
        Question(
            id=f"q{index}",
            type="multiple_choice",
            prompt=f"Question {index}",
            choices=[Choice(id="a", text="yes"), Choice(id="b", text="no")],
            correct_choice_id="a",
            explanation=f"Explanation {index} names the idea.",
        )
        for index in range(1, 11)
    ]
    answers = {f"q{index}": "a" if index <= 6 else "b" for index in range(1, 11)}
    graded = grade_quiz(questions, answers)
    assert graded["correct"] == 6
    assert graded["total"] == 10
    assert graded["passed"] is False
    assert graded["results"][0]["explanation"].startswith("Explanation 1")
    assert graded["results"][6]["correct"] is False


def test_short_answer_feedback_names_the_missing_idea():
    question = Question(
        id="short",
        type="short_answer",
        prompt="What is a case?",
        keywords=["case", "work"],
        explanation="A case is the unit of work.",
        sample_answer="A case is the work.",
    )
    graded = grade_quiz([question], {"short": "case"})
    assert "work" in graded["results"][0]["feedback"]
    assert graded["results"][0]["explanation"] == "A case is the unit of work."
