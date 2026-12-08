# ADR 0031: Teach prioritizing outcomes as a published Pega BSA lesson

Status: accepted.

## Context

The BSA outcome module teaches outcomes and their measures, but a DCO session usually produces more outcomes than one release can carry. Without an order the sponsor agreed to, the loudest voice in the build decides, and the dropped outcome is discovered at the demo.

## Options

1. Let the release carry every outcome the session named, in session order.
2. Add a published lesson on prioritizing outcomes with sponsors, with a worked example and a ten-question quiz, placed at the end of the BSA outcome module.

## Decision

Option 2. The lesson ranks outcomes by the measure they move and the cost of delay, puts the order in the sponsor's words, and names what waits for the next release before build starts.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA outcome module (14-bsa-outcome), after The happy path.
