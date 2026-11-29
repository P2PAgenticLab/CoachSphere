# Retro 09

Features 17 and 18. Both are merged, deployed, and live-verified.

## What worked

- Functions and return is a published Python lesson with a worked example, ten quiz questions, and two coding labs. The quiz asks what a missing return gives back and why a default list is shared.
- Field types and data references is a published Pega lesson. The quiz asks why a comma-separated applicant field fails a report, and when a product is a reference instead of a copy.
- Both deploys skipped the SQLite migrate job. `/readyz` stayed on migration `021_review_explanation`.
- The live functions spec passed. The live field-types spec passed.

## Misses

- Feature 18 had to be rebased after feature 17 because both append the changelog. The lessons do not share a module.
- A later comprehensions lesson edits the same coding-labs file. The rebase kept both the functions key and the comprehensions key.

## Review findings

- The quiz should include the failure the page warns about, not only the happy definition.
- Two coding-lab entries in one JSON file both stay. Dropping a key makes that lesson fail catalog load.

## Bugs caught late

None on the live service.

## CI and deploy

- Both pull requests were green before merge. End-to-end remained the long job.
- Feature 17 deploy [46256581498](https://github.com/P2PAgenticLab/CoachSphere/actions/runs/46256581498). API `coachsphere-api-00037-hdf`. Web `coachsphere-web-00035-w57`.
- Feature 18 deploy [46257257328](https://github.com/P2PAgenticLab/CoachSphere/actions/runs/46257257328). API `coachsphere-api-00038-rwm`. Web `coachsphere-web-00036-j6t`.

## Skill edits

- `agentic-learning-app-builder`: quiz the failure the page warns about.
- `senior-software-engineer`: keep both coding-lab keys on rebase.
