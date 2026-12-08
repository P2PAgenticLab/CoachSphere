# ADR 0064: Teach the demo evidence standard as a published Pega BSA lesson

Status: accepted.

## Context

The checkpoints module teaches sprint review evidence and Friday traces. It does not state the standard a demo is held to: the evidence is a live case moving through real stages with real values, not slides about the case. Demos run on screenshots and happy paths pass review and fail users, and nobody can tell from the demo which one happened.

## Options

1. Leave demo quality to the confidence of the presenter.
2. Add a published lesson with a worked example and a ten-question quiz, placed after The case design review checklist in the BSA checkpoints module.

## Decision

Option 2. The lesson states the evidence standard: a live case, seeded data with named values, the deciding field shown changing the route, one alternate walked, and failures shown rather than hidden. The worked example is a sprint demo of a permits case.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA checkpoints module, after The case design review checklist.
