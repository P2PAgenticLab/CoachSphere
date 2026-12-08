# Design 0060: The story quality bar

ADR: `docs/adr/0060-bsa-story-bar.md`.

## UX

Learners open `/learn/pega/bsa-story-bar`. The page teaches the checks a story must pass before a sprint accepts it: one persona, one outcome, one stage, testable acceptance, and a written out-of-scope line. A worked example is an employee onboarding story that fails the bar and is rewritten to pass it. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-story-bar`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about the first test a story must pass.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
