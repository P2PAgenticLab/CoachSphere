# Design 0039: UAT readiness

ADR: `docs/adr/0039-uat-readiness.md`.

## UX

Learners open `/learn/pega/bsa-uat-readiness`. The page teaches what ready means for user acceptance testing, the readiness check a BSA runs before the testers start, and how a design miss differs from a build defect once UAT opens. A worked example is a claims case held one day because one persona had no access. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-uat-readiness`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what makes a case ready for UAT.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
