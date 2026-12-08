# Design 0072: Defend your case design

ADR: `docs/adr/0072-interview-defense.md`.

## UX

Learners open `/learn/pega/bsa-interview-defense`. The page teaches the trace answer: outcome, the field or stage the decision rests on, and the evidence that would change it. It covers conceding a landed point and repairing it in the room. A worked example is a candidate defending an emergency routing field against a panel that argues for two fields. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-interview-defense`.

## Tests

The BSA quiz-bank test and the backend BSA catalog test expect the new id at the end of the BSA module list, with ten questions, both multiple choice and a short answer, and an explanation on every question. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what a defence answer starts with.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
