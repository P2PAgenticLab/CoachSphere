# Design 0058: Friday mixed drill across the BSA path

ADR: `docs/adr/0058-bsa-m2-friday-drill.md`.

## UX

Learners open `/learn/pega/bsa-m2-friday-drill`. The page teaches how to run one case through the outcome, scope, story, and view lenses in a single timed drill, and how to write the miss instead of hiding it. A worked example is a storm-damage claim case. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-m2-friday-drill`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what the drill keeps as its unit.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
