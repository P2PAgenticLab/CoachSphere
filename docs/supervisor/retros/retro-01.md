# Retro 01

Features 1 and 2. Both are merged, deployed, and live-verified.

## What worked

- One user-visible change per pull request, with an ADR, a design note, and the four-level checklist.
- The same Playwright spec that ran in CI also passed against the deployed web and API.
- With `DEPLOY_DB=sqlite`, the migrate step printed the skip line and the API still reached `/readyz`.
- The review deck now waits for an attempt before it shows the answer, and the dashboard links to the cards that are due.

## Misses

- The first review-answer implementation read the correct choice from the public quiz type. That type does not include the key, and the web build failed. The graded response now carries the answer text.
- Stacked pull requests both edited the changelog. The second one had to be rebased, and CI ran again.

## Review findings

- Web build: a public question is not the full quiz question. The production typecheck is the check that caught it.
- No production bug after merge. The live specs passed on the first try after the type fix.

## Bugs caught late

None on the live service. The type error was caught before merge.

## CI and deploy

- End-to-end is the long check, about five minutes.
- A docs-only merge still builds and deploys both images. Do not merge a second change while that deploy is the one you are verifying.
- SQLite skips the Cloud Run migrate job. Postgres is still the path for real learners.

## Skill edits

- `senior-software-engineer`: keep both changelog bullets; live-check after merge; exclude a test harness the image omits.
- `nextjs-react-architect`: no answer keys in the client bundle; exclude Playwright from the app typecheck when the image omits it.
- `python-fastapi-api-builder`: owner-scoped counts; answer text comes back on the graded response.
- `agentic-learning-app-builder`: hide the answer until the attempt; show the due count on the home screen.
- `ai-research-phd-level`: cite the paper and say whether the change measures the effect.
- `llm-api-cloud-run-production`: skip a one-shot migrate job when each instance has its own disk.
- `principal-application-architect`: readiness may say storage is ephemeral without failing the probe.
