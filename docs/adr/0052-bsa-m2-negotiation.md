# ADR 0052: Teach negotiating scope in the room as a published Pega BSA lesson

Status: accepted.

## Context

Scope is usually lost outside the workshop: a sponsor adds a stage in a corridor, a stakeholder trades a requirement in a side call, and the case grows without a decision anyone can point to. The BSA path teaches scope statements and change control, but not the live negotiation, in the room, where the growth actually happens.

## Options

1. Leave in-room negotiation inside the scope change material.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Done for one stage in the BSA month 2, second half module.

## Decision

Option 2. The lesson teaches trading instead of adding: every new item enters with a named exit or a named date cost, and the trade is written on the case in the room. The worked example is a sponsor asking for a reporting stage mid-DCO and the trade the BSA puts on the table.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA month 2, second half module, after Done for one stage.
