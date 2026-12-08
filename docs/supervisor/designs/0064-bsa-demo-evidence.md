# Design 0064: The demo evidence standard

ADR: `docs/adr/0064-bsa-demo-evidence.md`.

## UX

Learners open `/learn/pega/bsa-demo-evidence`. The page teaches what counts as evidence in a demo: a live case with named values, the deciding field shown changing the route, an alternate walked, and a failure shown instead of hidden. A worked example is a sprint demo of a permits case. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-demo-evidence`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what counts as demo evidence.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
