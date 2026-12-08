# Design 0071: Capstone: a claims case end to end

ADR: `docs/adr/0071-capstone-claims.md`.

## UX

Learners open `/learn/pega/bsa-capstone-claims`. The page teaches the full pass on a case that carries money: an outcome measured in days and accuracy, a life cycle with an alternate path that rejoins, a deciding field that is a coverage question, and stories that keep the claimant informed. A worked example is a motor claim carried from first notice to settlement. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-capstone-claims`.

## Tests

The content quality gate expects ten questions with both multiple choice and a short answer, unique prompts, and an explanation on every question. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what decides the route of a claim.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
