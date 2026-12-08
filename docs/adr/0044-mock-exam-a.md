# ADR 0044: Teach CPBA mock exam A as a published Pega BSA lesson

Status: accepted.

## Context

The BSA final module holds one final lesson. A learner meets the final's conditions for the first time at the final itself: timed, closed book, working from a short business note. A first attempt spent discovering the conditions is a first attempt wasted, and its score teaches nothing about which topics are weak.

## Options

1. Leave preparation to the CPBA prep lesson in the BSA module.
2. Add a published checkpoint lesson with a worked example and a ten-question quiz, placed after Pega BSA final.

## Decision

Option 2. Mock exam A runs under the final's conditions, on a fresh note, and its score is read as a list of topics to restudy. The worked example is a repairs case where the candidate misses the blank value of the deciding field and restudies that topic.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA final module, after Pega BSA final.
