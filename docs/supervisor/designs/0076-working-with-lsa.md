# Design 0076: Working with the lead system architect

ADR: `docs/adr/0076-working-with-lsa.md`.

## UX

Learners open `/learn/pega/bsa-working-with-lsa`. The page teaches the boundary by artefact: what the BSA owns, what the LSA owns, how a platform constraint is brought back as evidence against the outcome rather than as a veto, and what a good handoff contains. A worked example is an integration limit that forces a claims stage to split, negotiated without either side leaving its side of the boundary. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-working-with-lsa`.

## Tests

The BSA quiz-bank test and the backend BSA catalog test expect the new id at the end of the BSA module list, with ten questions, both multiple choice and a short answer, and an explanation on every question. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what the BSA owns in the partnership.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
