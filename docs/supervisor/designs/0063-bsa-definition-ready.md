# Design 0063: Definition of ready for BSA work

ADR: `docs/adr/0063-bsa-definition-ready.md`.

## UX

Learners open `/learn/pega/bsa-definition-ready`. The page teaches the six checks that make BSA work ready for a build team: stage, deciding field, data source, view, acceptance, and owned questions, and the difference between a well-written story and a ready one. A worked example is a claims story waiting on a data feed. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-definition-ready`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what ready adds to well written.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
