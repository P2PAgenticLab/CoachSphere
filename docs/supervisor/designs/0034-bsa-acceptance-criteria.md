# Design 0034: Acceptance criteria

ADR: `docs/adr/0034-bsa-acceptance-criteria.md`.

## UX

Learners open `/learn/pega/bsa-acceptance-criteria`. The page teaches writing each criterion as a set-up, an action, and an observable result, including the negative case. A worked example is the criteria for a claim document request story. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-acceptance-criteria`.

## Tests

The catalog quality tests cover the new lesson's ten questions, mixed question types, explanations, and unique prompts. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt asking what makes an acceptance criterion testable.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
