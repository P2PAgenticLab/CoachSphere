# Design 0077: Go-live readiness for the BSA

ADR: `docs/adr/0077-go-live.md`.

## UX

Learners open `/learn/pega/bsa-go-live`. The page teaches the BSA's readiness list: a baseline for the outcome measure, the built case checked against the scope line, the deciding field watched in the first days, support briefed on the escape routes, and rollback written as a decision with an owner and a trigger. A worked example is the repairs intake release, held for one missing baseline and then released. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-go-live`.

## Tests

The content quality gate expects ten questions with both multiple choice and a short answer, unique prompts, and an explanation on every question. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what the BSA signs at go-live.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
