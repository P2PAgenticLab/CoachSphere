# Design 0027: Case locking

ADR: `docs/adr/0027-case-locking.md`.

## UX

Learners open `/learn/pega/case-locking`. The page teaches the update lock, read versus save, and the timeout. A worked example is a loan review. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `case-locking`.

## Tests

The case quiz-bank test expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the exact title and the worked example, and sees a quiz prompt about what the default lock stops.

## Accessibility

The page uses the existing lesson studio. The title locator is exact because the page heading should not match a longer heading.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
