# Retro 08

Features 15 and 16. Both are merged, deployed, and live-verified.

## What worked

- Service levels is a published Pega lesson with a worked example and a ten-question quiz. It sits after Case lifecycle.
- The personal plan shows the task sentence beside the lesson link. When the page has a Worked example heading, that sentence says to read the example before the quiz.
- Both deploys skipped the SQLite migrate job. `/readyz` stayed on migration `021_review_explanation`.
- The live service-level spec passed. The live plan spec passed on the first try after deploy.

## Misses

- The first plan screen hid the task detail behind "Open the lesson," so the unit test passed while the learner never saw the sentence. The screen had to show the detail and the link together.
- Feature 16 had to be rebased after feature 15 because both append the changelog.

## Review findings

- A plan instruction is not done when it exists only on the plan object. The screen the learner reads has to show it.
- Do not replace an instruction with a link. Put the link next to the sentence.

## Bugs caught late

The hidden detail was caught by the local Playwright run before merge, not on the live service.

## CI and deploy

- Both pull requests were green before merge. End-to-end remained the long job.
- Feature 15 deploy [46253994275](https://github.com/P2PAgenticLab/CoachSphere/actions/runs/46253994275). API `coachsphere-api-00033-kpx`. Web `coachsphere-web-00031-ltx`.
- Feature 16 deploy [46254675100](https://github.com/P2PAgenticLab/CoachSphere/actions/runs/46254675100). API `coachsphere-api-00034-tww`. Web `coachsphere-web-00032-sc9`.

## Skill edits

- `agentic-learning-app-builder`: the plan says to read the worked example before the quiz, and that sentence is visible.
- `nextjs-react-architect`: show the instruction and the lesson link together.
- `senior-software-engineer`: assert the sentence on the screen, not only on the plan object.
