# ADR 0077: Teach release readiness and go-live as a published Pega BSA lesson

Status: accepted.

## Context

The BSA checkpoints module runs Friday checks on a case path and a scope boundary. It does not teach the BSA's part in the release itself: what must be true before go-live, what the BSA signs, what evidence replaces confidence, and what the first days after release must watch. Releases fail on unowned checks more often than on bad code, and the BSA owns several of the checks nobody else will pick up.

## Options

1. Leave go-live to the release process owned elsewhere.
2. Add a published lesson with a worked example and a ten-question quiz, placed at the end of the BSA checkpoints module.

## Decision

Option 2. The lesson gives the BSA a readiness list in case language: the outcome measure has a baseline, the scope line matches what was built, the deciding field is watched, support knows the escape routes, and rollback is a decision with a named owner and a trigger, not a hope. The BSA signs evidence, not enthusiasm.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA checkpoints module, after the Friday scope checkpoint.
