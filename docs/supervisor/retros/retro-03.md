# Retro 03

Features 5 and 6. Both are merged, deployed, and live-verified.

## What worked

- Due cards appear as soon as Reviews opens. The refresh button stayed.
- The explanation is stored on the card and shown only after the learner asks for the answer.
- Both deploys skipped the SQLite migrate job. `/readyz` moved to migration `021_review_explanation` after feature 6.
- The live Playwright specs passed on the first try against the deployment.

## Misses

- Feature 6 had to be rebased onto feature 5 because both edit the review page and the changelog. The page merge kept the autoload and the why line.

## Review findings

- CI was green for both pull requests after the rebase. No production bug showed up in the live specs.

## Bugs caught late

None on the live service.

## CI and deploy

- Rebase of a green pull request restarts the whole suite, including the five-minute end-to-end job.
- Two deploys in a row still each skip the migrate job when the database is SQLite.

## Skill edits

- `agentic-learning-app-builder`: open the practice list on the due items, and show the explanation only after the recall attempt.
