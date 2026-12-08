# Design 0067: The case one-pager standard

ADR: `docs/adr/0067-bsa-case-onepager.md`.

## UX

Learners open `/learn/pega/bsa-case-onepager`. The page teaches the one-pager standard: the decision at the top, then outcome, scope line, stages, deciding field, measures, and risks, each in a few lines on a single page. A worked example is a one-pager for a supplier returns case. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-case-onepager`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what sits at the top of the one-pager.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
