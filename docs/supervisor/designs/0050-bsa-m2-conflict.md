# Design 0050: Stakeholder conflict drill

ADR: `docs/adr/0050-bsa-m2-conflict.md`.

## UX

Learners open `/learn/pega/bsa-m2-conflict`. The page teaches how to separate a stated position from the outcome the case protects, and how a conflict decision is recorded. A worked example is a review stage disputed between operations and compliance. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-m2-conflict`.

## Tests

The catalog quality gate and the month 2 quality test expect the new id with ten questions holding both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about the first move in a stakeholder conflict.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
