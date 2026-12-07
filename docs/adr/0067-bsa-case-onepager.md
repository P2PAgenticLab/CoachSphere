# ADR 0067: Teach the case one-pager standard as a published Pega BSA lesson

Status: accepted.

## Context

The outcome module teaches starting from the outcome and tracing the happy path. It does not teach the one-pager a BSA writes so a sponsor can approve, challenge, or kill a case in one reading: the outcome, the scope line, the stages, the deciding field, the measures, and the open risks, on a single page. Without the standard, approval documents grow into decks, and the decision the sponsor is actually making hides on slide nine.

## Options

1. Leave the approval document to each BSA's template habit.
2. Add a published lesson with a worked example and a ten-question quiz, placed after The happy path a BSA can trace in the BSA outcome module.

## Decision

Option 2. The lesson states the one-pager standard: the six blocks, in order, each short enough that the whole fits one page, with the decision the sponsor is making written at the top. The worked example is a one-pager for a supplier returns case.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA outcome module, after The happy path a BSA can trace.
