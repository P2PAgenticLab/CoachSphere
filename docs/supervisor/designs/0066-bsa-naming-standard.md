# Design 0066: Naming cases, stages, and steps

ADR: `docs/adr/0066-bsa-naming-standard.md`.

## UX

Learners open `/learn/pega/bsa-naming-standard`. The page teaches the naming standard: business nouns for case types, outcome phrases for stages, verb-first names for steps, and field names a report reader understands. A worked example is a badly named permits case renamed to the standard. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-naming-standard`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what a case type name must be.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
