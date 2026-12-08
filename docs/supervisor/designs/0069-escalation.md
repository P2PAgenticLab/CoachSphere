# Design 0069: When to escalate a risk

ADR: `docs/adr/0069-escalation.md`.

## UX

Learners open `/learn/pega/bsa-escalation`. The page teaches the two tests a risk must pass before it goes up, what an escalation carries, and what stays in the room. A worked example is an undecided eligibility policy on a benefits case, escalated with the outcome, the decision, and the date. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-escalation`.

## Tests

The content quality gate expects ten questions with both multiple choice and a short answer, unique prompts, and an explanation on every question. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about when a risk gets escalated.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
