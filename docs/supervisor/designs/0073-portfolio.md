# Design 0073: The evidence portfolio

ADR: `docs/adr/0073-portfolio.md`.

## UX

Learners open `/learn/pega/bsa-portfolio`. The page teaches what a BSA portfolio holds: a case one-pager, a trace, a decision log extract, and a repaired design shown before and after, each labelled honestly as client or training work. A worked example is a portfolio assembled from the two capstones in this module. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-portfolio`.

## Tests

The content quality gate expects ten questions with both multiple choice and a short answer, unique prompts, and an explanation on every question. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what a BSA portfolio holds.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
