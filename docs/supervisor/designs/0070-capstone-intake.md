# Design 0070: Capstone: an intake case end to end

ADR: `docs/adr/0070-capstone-intake.md`.

## UX

Learners open `/learn/pega/bsa-capstone-intake`. The page teaches the order of a full BSA pass over one case: outcome first, life cycle, the deciding field, stories, and the scope line, each checked against the one before it. A worked example is a housing repairs intake case carried through all five in order. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-capstone-intake`.

## Tests

The content quality gate expects ten questions with both multiple choice and a short answer, unique prompts, and an explanation on every question. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what a capstone pass starts with.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
