from app.coach import classify_intent, example_reply
from app.content import Lesson


def _lesson(body: str) -> Lesson:
    return Lesson(
        id="exceptions-and-with",
        title="Exceptions and with",
        summary="Catch a narrow error.",
        subject_id="python",
        module_id="fundamentals",
        duration_minutes=40,
        exercise=False,
        status="published",
        objectives=["Catch ValueError"],
        track_notes={},
        body=body,
        questions=[],
    )


def test_worked_example_is_its_own_intent():
    assert classify_intent("Show me a worked example of int()") == "example"
    assert classify_intent("Quiz me on ports") == "quiz"


def test_example_reply_quotes_the_section_and_not_a_missing_one():
    body = """# Exceptions

## Worked example

```python
port = int(text)
```

## Try this

Change the function.
"""
    reply = example_reply(_lesson(body), "Ada,")
    assert "port = int(text)" in reply
    assert "not the quiz key" in reply
    assert "Try this" not in reply
    missing = example_reply(_lesson("# No example here\n"), "Ada,")
    assert "does not have a worked example section yet" in missing
    assert "Open a published lesson first" in example_reply(None, "Ada,")
