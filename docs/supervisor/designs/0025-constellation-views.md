# Design 0025: Constellation views

ADR: `docs/adr/0025-constellation-views.md`.

## UX

Learners open `/learn/pega/constellation-views`. The page teaches fields, partials, read-only versus editable, and actions. A worked example is a loan intake view and a review view. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `constellation-views`.

## Tests

The UI quiz-bank test expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what a view is bound to.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
