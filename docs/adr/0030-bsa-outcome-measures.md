# ADR 0030: Teach outcome measures as a published Pega BSA lesson

Status: accepted.

## Context

The BSA outcome module starts from the outcome before the rule type, but it never says how the sponsor checks that the outcome happened. Measures get invented at go-live, when the baseline is gone, and the team is left arguing about whether the case helped.

## Options

1. Leave measures to the sponsor's reporting team after go-live.
2. Add a published lesson on outcome measures and KPIs a sponsor can check, with a worked example and a ten-question quiz, placed at the end of the BSA outcome module.

## Decision

Option 2. The lesson has the BSA write, for each outcome, a measure with a baseline, a target, and the case field or report the number comes from, agreed in DCO while the baseline can still be taken.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA outcome module (14-bsa-outcome), after The happy path.
