# Design 0038: Sprint review evidence

ADR: `docs/adr/0038-sprint-review.md`.

## UX

Learners open `/learn/pega/bsa-sprint-review`. The page teaches what counts as evidence in a sprint review, the order the review runs in, and what to do when a demo step fails. A worked example is a loan intake case traced in front of the sponsor, with one failed step logged. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-sprint-review`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what counts as evidence in a sprint review.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
