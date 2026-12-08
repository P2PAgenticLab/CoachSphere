# Design 0055: Friday stakeholder update

ADR: `docs/adr/0055-bsa-m2-friday-update.md`.

## UX

Learners open `/learn/pega/bsa-m2-friday-update`. The page teaches the fixed shape of a Friday update a sponsor can act on: what moved, what is blocked and who can unblock it, and what decision is needed by when. A worked example is a claims project's Friday update, before and after the shape is applied. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-m2-friday-update`.

## Tests

The catalog quality gate and the month 2 quality test expect the new id with ten questions holding both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what a Friday stakeholder update leads with.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
