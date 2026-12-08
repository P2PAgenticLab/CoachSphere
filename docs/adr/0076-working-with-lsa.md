# ADR 0076: Teach working with the lead system architect as a published Pega BSA lesson

Status: accepted.

## Context

The BSA module teaches the case, DCO, App Studio, and stories from the BSA's side of the table. It never teaches the working relationship the design depends on: what the BSA owes the lead system architect, what the LSA owes back, and where the boundary between business design and technical design actually runs when a real constraint — an integration limit, a performance ceiling — pushes back on the case.

## Options

1. Leave the BSA–LSA boundary to be learned on the first project.
2. Add a published lesson with a worked example and a ten-question quiz, placed at the end of the BSA module.

## Decision

Option 2. The lesson draws the boundary by artefact, not by seniority: the BSA owns outcome, life cycle, deciding field, and scope; the LSA owns how the platform carries them. Constraints travel in both directions as evidence, and a BSA who brings a constraint-shaped problem gets a design answer, while one who brings a rule-level instruction gets a boundary dispute.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA module, at the end of the module list.
