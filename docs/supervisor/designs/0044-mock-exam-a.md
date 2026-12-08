# Design 0044: CPBA mock exam A

ADR: `docs/adr/0044-mock-exam-a.md`.

## UX

Learners open `/learn/pega/bsa-mock-exam-a`. The page teaches how mock exam A is run, what it asks the candidate to produce, and how its score is used. A worked example is a repairs note where the candidate misses the blank value of the deciding field and restudies that topic. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-mock-exam-a`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about how CPBA mock exam A is run.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
