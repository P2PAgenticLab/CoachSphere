# Design 0031: Prioritizing outcomes

ADR: `docs/adr/0031-bsa-outcome-priorities.md`.

## UX

Learners open `/learn/pega/bsa-outcome-priorities`. The page teaches ranking outcomes by the measure they move and the cost of delay, and naming what waits before build starts. A worked example is a sponsor session ordering three claim outcomes for one release. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-outcome-priorities`.

## Tests

The catalog quality tests cover the new lesson's ten questions, mixed question types, explanations, and unique prompts. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt asking what outcomes are ranked by.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
