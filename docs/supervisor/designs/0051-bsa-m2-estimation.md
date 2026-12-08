# Design 0051: Estimating BSA work

ADR: `docs/adr/0051-bsa-m2-estimation.md`.

## UX

Learners open `/learn/pega/bsa-m2-estimation`. The page teaches estimating BSA work as a range tied to named drivers, and what to write next to the number. A worked example is an estimate for a claims intake case, with its range and its load-bearing assumption. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-m2-estimation`.

## Tests

The catalog quality gate and the month 2 quality test expect the new id with ten questions holding both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about the shape of an honest BSA estimate.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
