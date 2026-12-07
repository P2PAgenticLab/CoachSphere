# Design 0029: Data requirements

ADR: `docs/adr/0029-bsa-data-requirements.md`.

## UX

Learners open `/learn/pega/bsa-data-requirements`. The page teaches the four facts a BSA writes for every field a stage needs, and the difference between a value, a data reference, and a list. A worked example is the data requirements for a claim intake stage. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-data-requirements`.

## Tests

The BSA quiz-bank test and the backend BSA catalog test expect the new id at the end of the module list and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt asking what a data requirement states.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
