# Design 0048: Drill: case design misses

ADR: `docs/adr/0048-bsa-drill-case-design.md`.

## UX

Learners open `/learn/pega/bsa-drill-case-design`. The page teaches the case design misses that repeat in reviews and how a timed drill runs. A worked example is a loan case life cycle with three planted misses and their fixes. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-drill-case-design`.

## Tests

The BSA quiz-bank test and the backend BSA catalog test expect the new id at the end of the BSA module list, with ten questions holding both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what counts as a miss in a drill.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
