# ADR 0050: Teach stakeholder conflict as a published Pega BSA drill

Status: accepted.

## Context

Month 2 of the BSA path maps stakeholders and names who can veto. It does not practise what happens when two stakeholders want opposite things from the same stage: operations wants the review step removed, compliance requires it. A BSA who has only read about conflict freezes or splits the difference, and both are design failures.

## Options

1. Leave conflict handling inside the stakeholder mapping lesson.
2. Add a published drill lesson with a worked example and a ten-question quiz, placed after When a child case is honest in the BSA month 2, first half module.

## Decision

Option 2. The drill separates the position each side states from the outcome the case must protect, and makes the learner write the decision, the decider, and the evidence that would change it. The worked example is a review stage disputed between operations and compliance.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA month 2, first half module, after When a child case is honest.
