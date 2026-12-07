# Design 0062: The case design review checklist

ADR: `docs/adr/0062-bsa-case-review.md`.

## UX

Learners open `/learn/pega/bsa-case-review`. The page teaches the checklist a reviewer runs on a case design before build: outcome, stage names, deciding field, alternates, owners, views, and service levels, and how a finding is written so the designer can act on it. A worked example is a loan case design review. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-case-review`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about the first item on the checklist.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
