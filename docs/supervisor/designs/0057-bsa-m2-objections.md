# Design 0057: Handling sponsor objections with evidence

ADR: `docs/adr/0057-bsa-m2-objections.md`.

## UX

Learners open `/learn/pega/bsa-m2-objections`. The page teaches classifying an objection as fact, forecast, or value, and answering each kind with its matching evidence. A worked example is a sponsor objecting to the review threshold, answered with the case's send-back data. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-m2-objections`.

## Tests

The catalog quality gate and the month 2 quality test expect the new id with ten questions holding both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about the first step in answering a sponsor objection.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
