# Design 0016: Exceptions and with

ADR: `docs/adr/0016-python-exceptions.md`.

## UX

Learners open `/learn/python/exceptions-and-with`. The page teaches narrow `except`, `else`, `finally`, and `with`, then a worked example, then Try this. The Quiz tab has ten questions. The fundamentals list shows the lesson after First Python programs.

## API

No change. Grading uses the existing lesson quiz.

## Data

No migration. New markdown and JSON. The module list gains `exceptions-and-with`.

## Tests

The Python fundamentals quiz-bank test expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title, and sees a quiz prompt about `ValueError`.

## Accessibility

The page uses the existing lesson studio: headings, a quiz tab, and labeled choices.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
