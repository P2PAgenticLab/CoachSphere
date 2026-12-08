# Design 0036: Defensible views

ADR: `docs/adr/0036-bsa-defensible-views.md`.

## UX

Learners open `/learn/pega/bsa-defensible-views`. The page teaches the one question that defends any field on a view, why review views stay read-only, and where actions belong. A worked example is an assessor's claim view defended field by field in a review. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-defensible-views`.

## Tests

The catalog quality tests cover the new lesson's ten questions, mixed question types, explanations, and unique prompts. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt asking what question defends a field on a view.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
