# Design 0045: CPBA mock exam B

ADR: `docs/adr/0045-mock-exam-b.md`.

## UX

Learners open `/learn/pega/bsa-mock-exam-b`. The page teaches how mock exam B differs from A, when it is taken, and how the two attempts are compared by topic. A worked example is a permits note taken after a scope restudy, with one broad scope line as the remaining miss. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-mock-exam-b`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about how mock exam B differs from mock exam A.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
