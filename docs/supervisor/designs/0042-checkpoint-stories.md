# Design 0042: Checkpoint: stories

ADR: `docs/adr/0042-checkpoint-stories.md`.

## UX

Learners open `/learn/pega/checkpoint-bsa-stories`. The page teaches what the stories checkpoint checks first, what size of story passes, and where a story resting on an assumption goes. A worked example is a claims backlog where one story passes, one is sliced, and one is logged as an assumption. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `checkpoint-bsa-stories`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what the stories checkpoint checks first.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
