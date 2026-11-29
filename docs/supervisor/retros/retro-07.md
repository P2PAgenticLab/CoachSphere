# Retro 07

Features 13 and 14. Both are merged, deployed, and live-verified.

## What worked

- Exceptions and with is a published Python lesson with a worked example, ten quiz questions, and two coding labs. The catalog loads only when those labs exist.
- The lesson coach treats "show me a worked example" as its own intent. It quotes the Worked example section and says the walk-through is not the quiz key. A page without that heading gets an explicit sentence.
- Both deploys skipped the SQLite migrate job. `/readyz` stayed on migration `021_review_explanation`.
- The live exceptions spec passed. The live coach spec passed, and a signed-in ask on the exceptions lesson showed the walk-through sentence.

## Misses

- Feature 14 had to be rebased after feature 13 because both append the changelog. The coach code did not depend on the new lesson.

## Review findings

- Quote the marked section. Do not invent an example, and do not include the answer key.
- A Python lesson that is published without two coding labs fails catalog load. The quiz-bank test that lists the module must name the new id.

## Bugs caught late

None on the live service.

## CI and deploy

- Both pull requests were green before merge. End-to-end remained the long job.
- Feature 13 deploy [46252616292](https://github.com/P2PAgenticLab/CoachSphere/actions/runs/46252616292). API `coachsphere-api-00031-779`. Web `coachsphere-web-00029-89m`.
- Feature 14 deploy [46253320788](https://github.com/P2PAgenticLab/CoachSphere/actions/runs/46253320788). API `coachsphere-api-00032-w2w`. Web `coachsphere-web-00030-jvl`.

## Skill edits

- `agentic-learning-app-builder`: one worked example, then a ten-question quiz; the coach quotes the section.
- `agentic-app-architect`: the example request is its own intent and does not carry the key.
- `senior-software-engineer`: two coding labs, and the module's lesson-id test includes the new id.
