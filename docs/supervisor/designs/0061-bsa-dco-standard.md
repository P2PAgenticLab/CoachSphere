# Design 0061: The DCO facilitation standard

ADR: `docs/adr/0061-bsa-dco-standard.md`.

## UX

Learners open `/learn/pega/bsa-dco-standard`. The page teaches the facilitation standard for a Direct Capture of Objectives session: who must be in the room, what is written before the session, how capture happens in the open, and how the session closes with a read-back. A worked example is a vendor onboarding DCO session. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-dco-standard`.

## Tests

The BSA quiz-bank test and the backend BSA catalog test expect the new id at the end of the module list and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about the first rule of the standard.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
