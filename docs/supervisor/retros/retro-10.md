# Retro 10

Features 19 and 20. Both are merged, deployed, and live-verified. The ledger had stopped at 18. This retro records the two that were already on main.

## What worked

- Routing and work queues is a published Pega lesson. The quiz separates a work queue, a worklist, and Get Next Work.
- Comprehensions is a published Python lesson with two coding labs. The quiz says a side effect belongs in a loop.
- Both feature deploys skipped the SQLite migrate job. `/readyz` stayed on migration `021_review_explanation`.
- After the retro 09 deploy moved the revisions, both live specs passed again on API `coachsphere-api-00041-kk8` and web `coachsphere-web-00039-kn9`.

## Misses

- The ledger was not updated in the same turn the two lessons merged. The count stayed at 18 until this retro.
- The first comprehensions Playwright check used a heading name that also matched "List comprehensions" and "Dict comprehensions". The locator needed an exact name.

## Review findings

- Re-check a merged lesson after a later deploy, because a docs deploy replaces the revisions.
- A title that is a prefix of a section heading is not a unique accessible name.

## Bugs caught late

The heading match failed in the local Playwright run, before merge. The live service did not show it.

## CI and deploy

- Both pull requests were green before merge. End-to-end remained the long job.
- Feature 19 deploy [46257871012](https://github.com/P2PAgenticLab/CoachSphere/actions/runs/46257871012). API `coachsphere-api-00039-gpg`. Web `coachsphere-web-00037-ctk`.
- Feature 20 deploy [46258438719](https://github.com/P2PAgenticLab/CoachSphere/actions/runs/46258438719). API `coachsphere-api-00040-npr`. Web `coachsphere-web-00038-hs8`.
- Re-check deploy is the retro 09 deploy [46258992881](https://github.com/P2PAgenticLab/CoachSphere/actions/runs/46258992881). API `coachsphere-api-00041-kk8`. Web `coachsphere-web-00039-kn9`.

## Skill edits

- `senior-software-engineer`: exact heading name when the title is a prefix.
- `nextjs-react-architect`: the same rule for a page heading test.
- `agentic-learning-app-builder`: quiz the decision learners mix up.
