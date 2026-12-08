# Design 0041: Checkpoint: scope

ADR: `docs/adr/0041-checkpoint-scope.md`.

## UX

Learners open `/learn/pega/checkpoint-bsa-scope`. The page teaches what the scope checkpoint reads first, how the deciding field is tested including its blank value, and what makes an out-of-scope line hold. A worked example is a vendor onboarding case where one argued stage is ruled out and recorded. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `checkpoint-bsa-scope`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about which line the scope checkpoint reads first.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
