# ADR 0056: Teach handing a case design to the build team as a published Pega BSA lesson

Status: accepted.

## Context

A case design crosses from the BSA to the build team at the worst-documented moment of the project. The workshops were live and verbal; the build team inherits slides, a case type, and whatever the BSA remembers being agreed. The questions that come back in the first build week are predictable, and most of them should have been answered in the handoff.

## Options

1. Leave the handoff as an informal walkthrough meeting.
2. Add a published lesson with a worked example and a ten-question quiz, placed after When a child case is honest in the BSA month 2, first half module.

## Decision

Option 2. The lesson defines the handoff as a package: the case as built in App Studio, the decision record, the open questions with owners, and the walkthrough where builders mark what they cannot build from the package alone. The worked example is a claims case handoff and the three gaps its walkthrough exposed.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA month 2, first half module, after When a child case is honest.
