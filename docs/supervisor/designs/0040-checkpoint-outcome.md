# Design 0040: Checkpoint: outcomes

ADR: `docs/adr/0040-checkpoint-outcome.md`.

## UX

Learners open `/learn/pega/checkpoint-bsa-outcome`. The page teaches the one question the outcomes checkpoint asks, what a checkable measure is, and which outcome statements fail. A worked example is a claims outcome rewritten from faster to a number of days with a baseline. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `checkpoint-bsa-outcome`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what the outcomes checkpoint asks first.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
