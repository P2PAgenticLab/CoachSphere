# ADR 0032: Teach scope change control as a published Pega BSA lesson

Status: accepted.

## Context

The BSA scope module teaches the deciding field and the alternate that rejoins, but not what happens when scope moves after DCO. Changes arrive in corridors and demos, get built on goodwill, and surface as missed dates with no record of who agreed to what.

## Options

1. Let post-DCO changes be handled case by case by the delivery lead.
2. Add a published lesson on scope change control after DCO, with a worked example and a ten-question quiz, placed at the end of the BSA scope module.

## Decision

Option 2. The lesson routes every change through the same four steps: write the change, price it against the plan, let the sponsor trade it against something of equal size, and record the decision where the scope lives.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA scope module (15-bsa-scope), after The alternate that rejoins.
