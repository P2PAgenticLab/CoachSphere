# Design 0020: Functions and return

ADR: `docs/adr/0020-python-functions.md`.

## UX

Learners open `/learn/python/functions-and-return`. The page teaches parameters, defaults, return versus print, and why a default list is shared. A worked example is `parse_port`. The Quiz tab has ten questions. Two coding labs sit on the lesson. The fundamentals list shows it after Exceptions and with.

## API

No change.

## Data

No migration. New markdown, JSON, and two coding labs. The module list gains `functions-and-return`.

## Tests

The Python fundamentals quiz-bank test expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about a missing return.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
