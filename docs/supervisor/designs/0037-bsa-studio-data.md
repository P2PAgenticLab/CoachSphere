# Design 0037: App Studio data modelling

ADR: `docs/adr/0037-bsa-studio-data.md`.

## UX

Learners open `/learn/pega/bsa-studio-data`. The page teaches modelling the data a case owns, referencing records that live elsewhere, and keeping one definition per fact. A worked example is the data model under a claim case, built in App Studio. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-studio-data`.

## Tests

The catalog quality tests cover the new lesson's ten questions, mixed question types, explanations, and unique prompts. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt asking what a BSA models in App Studio first.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
