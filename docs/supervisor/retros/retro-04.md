# Retro 04

Features 7 and 8. Both are merged, deployed, and live-verified.

## What worked

- Mark all read clears every unread note for the signed-in learner, and each item can still be marked alone.
- The lesson header shows Reviews (N) when cards are due. The live spec saw Reviews (1).
- Both deploys skipped the SQLite migrate job. `/readyz` stayed on migration `021_review_explanation`.

## Misses

- Feature 7 was green on an older base, then had to be rebased after later changelog commits, so CI ran again.
- The first version of the lesson spec would have missed the nav if the learner had not opened the desk first. This spec enters the desk before the lesson.

## Review findings

- A bulk route named `read-all` must be registered before `/{id}/read`, or the word is parsed as an id.
- The count belongs in the link name. A separate badge would be easier to miss with a screen reader.

## Bugs caught late

None on the live service. Both Playwright specs passed against the deployment.

## CI and deploy

- Rebase restarts the suite. End-to-end is still the long job.
- Migrate stayed skipped for SQLite.

## Skill edits

- `python-fastapi-api-builder`: fixed paths before `{id}` paths; bulk updates stay owner-scoped.
- `nextjs-react-architect`: put a nav count in the accessible name.
- `principal-web-compliance-accessibility`: a count beside a link is part of the link name.
- `agentic-learning-app-builder`: link to the practice deck from the study screen and show how many items are due.
