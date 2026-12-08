# ADR 0071: Add a claims capstone as a published Pega BSA lesson

Status: accepted.

## Context

The intake capstone (ADR 0070) runs the full BSA pass over a service intake case. Claims work stresses a different muscle: the deciding field is a coverage question, the stages carry money, and an alternate path — the dispute — must rejoin without losing the record. A BSA who can only design intake has not shown the chain holds on a case with a payment at the end of it.

## Options

1. Treat the intake capstone as sufficient evidence for the whole path.
2. Add a published capstone lesson on a claims case, with a worked example and a ten-question quiz, placed at the end of the BSA final module, at sixty minutes.

## Decision

Option 2. The capstone carries a motor claim from first notice to settlement: outcome, life cycle with an alternate dispute path that rejoins, the coverage field that decides the route, stories, and a scope line that keeps payments honest about what this release does not settle.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA final module, at the end of the module list.
