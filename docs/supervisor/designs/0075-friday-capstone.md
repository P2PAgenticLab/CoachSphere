# Design 0075: Friday checkpoint: the capstone clinic

ADR: `docs/adr/0075-friday-capstone.md`.

## UX

Learners open `/learn/pega/bsa-m2-friday-capstone`. The page teaches the Friday clinic: one capstone on the table, the chain checked in capstone order, each break named with a repair and an owner before the week ends. A worked example is a clinic run over the repairs intake capstone, which finds a story that names no stage. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-m2-friday-capstone`. The lesson carries plan month 2, like every lesson in this module.

## Tests

The content quality gate and the month 2 quality test expect ten questions with both multiple choice and a short answer, unique prompts, and an explanation on every question. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what the clinic puts on the table.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
