# ADR 0045: Teach CPBA mock exam B as a published Pega BSA lesson

Status: accepted.

## Context

Mock exam A gives a candidate a score and a list of missed topics. One mock cannot show whether the restudy worked, because retaking the same note measures memory of that note. Without a second, fresh paper, a candidate walks into the final on the strength of familiarity.

## Options

1. Let candidates retake mock exam A until they pass it.
2. Add a published checkpoint lesson with a worked example and a ten-question quiz, placed after CPBA mock exam A.

## Decision

Option 2. Mock exam B is a fresh business note under the same conditions and the same bar. The two attempts are compared by topic: which misses closed, and which remain open going into the final. The worked example is a permits note taken after a scope restudy, with one broad scope line as the remaining miss.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA final module, after CPBA mock exam A.
