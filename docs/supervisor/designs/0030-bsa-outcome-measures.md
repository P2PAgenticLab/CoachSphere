# Design 0030: Outcome measures

ADR: `docs/adr/0030-bsa-outcome-measures.md`.

## UX

Learners open `/learn/pega/bsa-outcome-measures`. The page teaches what makes a measure a sponsor can check: a baseline, a target, and a source on the case. A worked example is the measures for a claim outcome. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-outcome-measures`.

## Tests

The catalog quality tests cover the new lesson's ten questions, mixed question types, explanations, and unique prompts. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt asking what an outcome measure needs.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
