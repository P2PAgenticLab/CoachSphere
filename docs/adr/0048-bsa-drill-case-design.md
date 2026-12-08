# ADR 0048: Teach case design misses as a published Pega BSA drill

Status: accepted.

## Context

The BSA module teaches case design once, in Case design and DCO. Learners meet the same design errors again in reviews: a stage that is really one step, a rejection with no alternate stage, an assignment routed to a named person. Knowing the rule and spotting the miss under time pressure are different skills, and only the first is taught.

## Options

1. Leave error-spotting inside the existing case design lesson.
2. Add a published drill lesson with a worked example and a ten-question quiz, placed after Interview scope in the BSA module.

## Decision

Option 2. The drill names the misses that repeat, runs a timed pass over a life cycle, and makes the learner state each fix in one sentence. The worked example is a loan case life cycle with three planted misses and their fixes.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA module, after Interview scope.
