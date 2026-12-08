# Design 0033: Out-of-scope statements

ADR: `docs/adr/0033-bsa-out-of-scope.md`.

## UX

Learners open `/learn/pega/bsa-out-of-scope`. The page teaches writing each exclusion as a named item with a reason and a destination, and placing the list where the scope is agreed. A worked example is the out-of-scope list for a claim case. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-out-of-scope`.

## Tests

The catalog quality tests cover the new lesson's ten questions, mixed question types, explanations, and unique prompts. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt asking what an out-of-scope statement names.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
