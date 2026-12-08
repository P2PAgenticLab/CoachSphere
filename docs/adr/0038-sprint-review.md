# ADR 0038: Teach sprint review evidence as a published Pega BSA lesson

Status: accepted.

## Context

The BSA checkpoints module teaches a Friday trace of one case and of a scope line. It does not teach what a sprint review must show. A review run on slides of finished stories lets a team call work done that no sponsor has seen run, and the miss surfaces at UAT instead of in the room.

## Options

1. Leave review practice inside the two Friday checkpoint lessons.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Friday checkpoint: the scope line.

## Decision

Option 2. The lesson binds the review to one traced case, the values that chose its path, and the measures the business named. The worked example is a loan intake case shown at a sprint review, with one failed step logged instead of hidden.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA checkpoints module, after Friday checkpoint: the scope line.
