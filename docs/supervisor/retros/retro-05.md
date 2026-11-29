# Retro 05

Features 9 and 10. Both are merged, deployed, and live-verified.

## What worked

- The public certificate page announces the title, the learner, and the percent, and the PDF link includes the title.
- The mentor form blocks an empty STAR grade and announces the status.
- Both deploys skipped the SQLite migrate job. `/readyz` stayed on migration `021_review_explanation`.
- The live specs passed against the deployment.

## Misses

- The certificate live region repeated "80 percent", so the existing journey query matched two nodes and failed. The journey check now uses the visible score line with the separator.

## Review findings

- A polite live region is the right status pattern. It must not make an older text assertion ambiguous.
- A control that opens a new browsing context says so in the accessible name.

## Bugs caught late

None on the live service. The journey failure was in CI before merge.

## CI and deploy

- One end-to-end failure restarted the certificate pull request. The mentor pull request merged on the first green run.

## Skill edits

- `principal-web-compliance-accessibility`: fetched content uses a polite live region, and a new tab is named.
- `senior-software-engineer`: scope a text query when a hidden duplicate exists.
- `agentic-learning-app-builder`: a mentor note needs the task and the result.
- `nextjs-react-architect`: announce a fetched public result with aria-live polite.
