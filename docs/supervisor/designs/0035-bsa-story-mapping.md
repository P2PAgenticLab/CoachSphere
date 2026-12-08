# Design 0035: Story mapping

ADR: `docs/adr/0035-bsa-story-mapping.md`.

## UX

Learners open `/learn/pega/bsa-story-mapping`. The page teaches laying stages across the top, hanging stories under the stage they serve, reading gaps, and cutting a walking skeleton for the first release. A worked example is the story map for a home claim case. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-story-mapping`.

## Tests

The catalog quality tests cover the new lesson's ten questions, mixed question types, explanations, and unique prompts. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt asking what a story map lays across the top.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
