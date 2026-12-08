# Design 0054: Friday retro: measures that moved

ADR: `docs/adr/0054-bsa-m2-friday-retro.md`.

## UX

Learners open `/learn/pega/bsa-m2-friday-retro`. The page teaches running a retro off the measures the case already produces, and closing with one change, one owner, and one check date. A worked example is a claims team's Friday retro with its measures and the single change it chose. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-m2-friday-retro`.

## Tests

The catalog quality gate and the month 2 quality test expect the new id with ten questions holding both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what a Friday retro reads first.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
