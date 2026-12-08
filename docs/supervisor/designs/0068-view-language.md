# Design 0068: Plain language on every view

ADR: `docs/adr/0068-view-language.md`.

## UX

Learners open `/learn/pega/bsa-view-language`. The page teaches labels in the persona's words, instructions that state the next action, error text that names the field and the fix, and reading level as a check the BSA runs before review. A worked example is a benefits intake view rewritten from system words to worker words. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-view-language`.

## Tests

The content quality gate expects ten questions with both multiple choice and a short answer, unique prompts, and an explanation on every question. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what a view label must use.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
