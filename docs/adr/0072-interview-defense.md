# ADR 0072: Teach defending a case design as a published Pega BSA lesson

Status: accepted.

## Context

The BSA module has two interview lessons: one on the case, one on scope. Both rehearse answers about a design. Neither teaches the defence itself: how to hold a design decision in front of a panel that pushes on it, concede the point that is genuinely weak, and show the trace from outcome to story instead of arguing from preference.

## Options

1. Leave interview preparation at the two existing lessons.
2. Add a published lesson with a worked example and a ten-question quiz, placed at the end of the BSA module.

## Decision

Option 2. The lesson teaches one method: answer with the trace. Every defence names the outcome the decision serves, the field or stage it rests on, and the evidence that would change it. A point the panel lands is conceded and repaired on the spot, which is worth more than a flawless performance.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA module, after Interview: scope.
