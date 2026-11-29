# Design 0019: Plan worked example

ADR: `docs/adr/0019-plan-worked-example.md`.

## UX

On the personal plan, each task shows its detail. A lesson that has a Worked example heading says "Read the worked example on this page, then take its quiz." The quiz task says "Take the quiz after you have read the worked example." The lesson link stays beside that sentence. Other lessons keep the existing sentences.

## API

No change. The flag is on the public catalog summary.

## Data

No migration. `hasWorkedExample` is true when the lesson body contains a `## Worked example` heading.

## Tests

A unit test marks one published data-engineering summary and expects both the lesson task and the quiz task to mention the worked example.

## Accessibility

The sentences are the existing task detail text.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). The plan orders example then quiz. No measured comparison.
