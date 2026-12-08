# Design 0056: Handing a case design to the build team

ADR: `docs/adr/0056-bsa-m2-handoff.md`.

## UX

Learners open `/learn/pega/bsa-m2-handoff`. The page teaches the handoff as a package with a walkthrough that tests it, instead of a meeting that describes it. A worked example is a claims case handoff and the three gaps its walkthrough exposed. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-m2-handoff`.

## Tests

The catalog quality gate and the month 2 quality test expect the new id with ten questions holding both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what a case design handoff actually transfers.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
