# Retro 06

Features 11 and 12. Both are merged, deployed, and live-verified.

## What worked

- Today's plan title on the dashboard is a link to `/plan`. Nothing scheduled stays text.
- The lesson coach announces a signed-out send on the visible error line, and that line is assertive. Writing stays polite.
- Both deploys skipped the SQLite migrate job. `/readyz` stayed on migration `021_review_explanation`.
- The live specs passed on the first try.

## Misses

- Feature 12 had to be rebased after feature 11 because both append the changelog. The code did not conflict.

## Review findings

- Do not add a second hidden copy of a status sentence. The certificate page taught that, and the coach status follows it.
- A signed-out coach send still does not call the model. The announcement does not change that contract.

## Bugs caught late

None on the live service.

## CI and deploy

- Both pull requests were green before merge. End-to-end remained the long job.

## Skill edits

- `agentic-learning-app-builder`: today's task is a dashboard link.
- `agentic-app-architect`: signed-out refusal stays before any model call and is the visible status.
- `nextjs-react-architect`: aria-live goes on the visible sentence.
- `principal-web-compliance-accessibility`: progress is polite and a block is assertive.
