# ADR 0061: Teach the DCO facilitation standard as a published Pega BSA lesson

Status: accepted.

## Context

The BSA module teaches case design and DCO, runs a practice DCO, and prepares learners for the CPBA. It never states the facilitation standard a DCO session is held to: the decision maker present, the objective written before the session, capture done in the open, and decisions read back before anyone leaves. Sessions that miss the standard produce notes nobody can build from, and the miss is found weeks later.

## Options

1. Leave facilitation quality to the confidence of whoever runs the session.
2. Add a published lesson with a worked example and a ten-question quiz, placed after A BSA scope interview in the Pega business architect module.

## Decision

Option 2. The lesson states the standard as rules for before, during, and after the session, each rule a check the BSA can run on their own session. The worked example is a vendor onboarding DCO session.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the Pega business architect module, after A BSA scope interview.
