# Retro 02

Features 3 and 4. Both are merged, deployed, and live-verified.

## What worked

- The grade response already had the next interval, so the return sentence needed no new route.
- The same Playwright spec that failed in CI passed against the live site once the learner path was right.
- SQLite still skips the migrate job. `/readyz` stayed 200.

## Misses

- The first quiz-link spec opened the lesson before a desk profile existed. The lesson then shows setup instead of the quiz tab, and the click waited until the test timed out.
- The lesson page read route params outside Suspense. Navigating there logged an instant-shell error on every request.

## Review findings

- End-to-end failed twice on the same spec. The second failure was the missing profile, not the link itself.
- No production bug after the green run. The live spec passed.

## Bugs caught late

None on the live service. Both failures were in CI before merge.

## CI and deploy

- A 120 second timeout on one spec dominates the end-to-end job.
- The deploy after merge skipped the migrate job and served new revisions for both services.

## Skill edits

- `nextjs-react-architect`: read route params inside Suspense.
- `agentic-learning-app-builder`: link a miss to the practice deck, and say when a graded item returns.
- `senior-software-engineer`: create the profile a screen requires before the test looks for its controls.
