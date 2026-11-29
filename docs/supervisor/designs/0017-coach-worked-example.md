# Design 0017: Coach worked example

ADR: `docs/adr/0017-coach-worked-example.md`.

## UX

On a lesson, "Show me a worked example" returns the Worked example section, labeled as a walk-through and not the quiz key. If the page has no such heading, the coach says so and offers a quiz. The chat still requires a sign-in.

## API

No new path. Demo `coach_reply` classifies the intent before the quiz intent.

## Data

No migration. The section is markdown already on the lesson.

## Tests

- Unit: the intent is `example`, the section is quoted, the following heading is not, and a missing section or a missing lesson has its own sentence.
- Playwright: a signed-in learner on First Python programs, which has no Worked example heading, sees the fallback sentence.

## Accessibility

The reply is text in the existing coach transcript.

## Learning basis

Atkinson, Derry, Renkl, and Wortham (2000). The coach quotes the page. It does not claim a measured gain.
