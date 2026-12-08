# Design 0053: Turning demo feedback into stories

ADR: `docs/adr/0053-bsa-m2-demo-feedback.md`.

## UX

Learners open `/learn/pega/bsa-m2-demo-feedback`. The page teaches sorting demo comments into defect, story, taste, or question, and the different next action each sort earns. A worked example is a claims demo with five comments and the stories, fixes, and closures they produce. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-m2-demo-feedback`.

## Tests

The catalog quality gate and the month 2 quality test expect the new id with ten questions holding both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about the first step in converting demo feedback.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
