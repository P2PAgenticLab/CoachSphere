# ADR 0065: Teach the traceability standard as a published Pega BSA lesson

Status: accepted.

## Context

The scope module teaches the deciding field and the rejoining alternate. It does not state the traceability standard: every requirement traces to an outcome, a stage, a story, and a test, in both directions. Without the chain, a change to one requirement cannot be priced, a test failure cannot be explained, and scope questions are settled by memory in the room where the change is requested.

## Options

1. Leave traceability to whatever the delivery tool happens to link.
2. Add a published lesson with a worked example and a ten-question quiz, placed after An alternate that rejoins in the BSA scope module.

## Decision

Option 2. The lesson states the chain and the two walks that test it: forward from outcome to test, and backward from a failing test to the outcome it protects. The worked example is a mortgage case where one requirement is traced end to end.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA scope module, after An alternate that rejoins.
