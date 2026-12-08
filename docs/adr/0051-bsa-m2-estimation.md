# ADR 0051: Teach estimating BSA work as a published Pega lesson

Status: accepted.

## Context

Month 2 of the BSA path teaches stakeholder work and case craft. It never teaches the estimate: how long the DCO, the story writing, and the review cycles for one case type will take. BSA estimates are usually a single number given in a corridor, and the first workshop overrun is treated as a surprise instead of as the estimate being wrong in a known way.

## Options

1. Leave estimating to project management material outside the BSA path.
2. Add a published lesson with a worked example and a ten-question quiz, placed after When a child case is honest in the BSA month 2, first half module.

## Decision

Option 2. The lesson estimates BSA work in ranges tied to named drivers: number of personas, integrations, and decision rules the workshops must settle. The worked example is an estimate for a claims intake case, with the range and the assumption that would move it.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA month 2, first half module, after When a child case is honest.
