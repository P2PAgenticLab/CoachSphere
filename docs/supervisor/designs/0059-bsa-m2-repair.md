# Design 0059: Repairing a broken case design

ADR: `docs/adr/0059-bsa-m2-repair.md`.

## UX

Learners open `/learn/pega/bsa-m2-repair`. The page teaches a repair order for a broken case design: reproduce with one case, name the break point, make the smallest fix, and retest the whole path. A worked example is a returns case whose inspection alternate never rejoins. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-m2-repair`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about the first step in a repair.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
