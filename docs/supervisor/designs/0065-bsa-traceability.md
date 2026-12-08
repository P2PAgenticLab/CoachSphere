# Design 0065: The traceability standard

ADR: `docs/adr/0065-bsa-traceability.md`.

## UX

Learners open `/learn/pega/bsa-traceability`. The page teaches the traceability chain — outcome, requirement, stage, story, test — and the forward and backward walks that prove the chain holds. A worked example is a mortgage case requirement traced end to end. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-traceability`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what the traceability chain links.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
