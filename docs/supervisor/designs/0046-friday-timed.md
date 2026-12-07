# Design 0046: Friday timed case drill

ADR: `docs/adr/0046-friday-timed.md`.

## UX

Learners open `/learn/pega/bsa-friday-timed`. The page teaches how the Friday timed drill runs, why the clock is part of it, and what happens when time runs out mid-trace. A worked example is a returns case traced across three Fridays, with the stall moving as the trace becomes fluent. The Quiz tab has ten questions.

## API

No change.

## Data

No migration. New markdown and JSON. The module list gains `bsa-friday-timed`.

## Tests

The catalog quality gate expects the new id and ten questions with both multiple choice and a short answer. Playwright opens the lesson after the desk is entered, sees the title and the worked example, and sees a quiz prompt about what the Friday timed case drill is.

## Accessibility

The page uses the existing lesson studio.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). One worked example, then a quiz. No measured comparison.
