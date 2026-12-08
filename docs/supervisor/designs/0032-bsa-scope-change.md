# Design 0032: Scope change control

ADR: `docs/adr/0032-bsa-scope-change.md`.

## UX

Learners open `/learn/pega/bsa-scope-change`. The page teaches the four steps every post-DCO change goes through: write it, price it, trade it, record it. A worked example is a mid-build request to add a second approval to a claim case. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-scope-change`.

## Tests

The catalog quality tests cover the new lesson's ten questions, mixed question types, explanations, and unique prompts. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt asking what happens first when scope changes after DCO.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
