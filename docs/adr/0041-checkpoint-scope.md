# ADR 0041: Teach the scope checkpoint as a published Pega BSA lesson

Status: accepted.

## Context

The BSA scope module teaches the deciding field and the alternate that rejoins. It has no checkpoint, so the scope record a learner writes is never read back against a bar. Scope disagreements that stay quiet at this point surface during build, where they are settled by whoever shouts last instead of by the sponsor.

## Options

1. Leave scope checking to the DCO session and the sponsor's memory.
2. Add a published checkpoint lesson with a worked example and a ten-question quiz, placed after An alternate that rejoins.

## Decision

Option 2. The checkpoint reads the scope line aloud, tests the deciding field's values including the blank, and checks that every alternate rejoins or is cut. The worked example is a vendor onboarding case where one argued stage is ruled out by the sponsor and recorded.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA scope module, after An alternate that rejoins.
