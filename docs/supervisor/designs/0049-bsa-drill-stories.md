# Design 0049: Drill: story misses

ADR: `docs/adr/0049-bsa-drill-stories.md`.

## UX

Learners open `/learn/pega/bsa-drill-stories`. The page teaches the story misses that survive to sprint review and how a repair is written in the story itself. A worked example is a claims story carrying three planted misses and their repairs. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-drill-stories`.

## Tests

The catalog quality gate expects the new id with ten questions holding both multiple choice and a short answer, and the month 2 and catalog suites stay green. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about the first thing to check in a story drill.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
