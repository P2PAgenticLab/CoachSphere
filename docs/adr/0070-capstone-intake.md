# ADR 0070: Add an intake capstone as a published Pega BSA lesson

Status: accepted.

## Context

The BSA final module has one lesson: a final that traces one case, one scope boundary, and one deciding field. It does not ask the learner to produce the whole chain for a fresh case — outcome, life cycle, deciding field, stories, and the scope line — in one sitting, the way the CPBA evidence and the job both demand.

## Options

1. Leave the final as the only end-of-path assessment.
2. Add a published capstone lesson with a worked example and a ten-question quiz, placed after the BSA final in the BSA final module, at sixty minutes.

## Decision

Option 2. The capstone walks one intake case end to end: a repairs intake for a housing association, from the sponsor's outcome to the stories a team can finish, and the quiz checks each link in that chain rather than recall of terms.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA final module, after the BSA final.
