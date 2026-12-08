# Design 0052: Negotiating scope in the room

ADR: `docs/adr/0052-bsa-m2-negotiation.md`.

## UX

Learners open `/learn/pega/bsa-m2-negotiation`. The page teaches trading scope instead of adding to it, and writing the trade on the case before the room disperses. A worked example is a sponsor asking for a reporting stage mid-DCO and the trade the BSA puts on the table. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-m2-negotiation`.

## Tests

The catalog quality gate and the month 2 quality test expect the new id with ten questions holding both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about the rule for a new item entering scope.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
