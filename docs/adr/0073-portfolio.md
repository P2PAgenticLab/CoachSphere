# ADR 0073: Teach the BSA evidence portfolio as a published Pega BSA lesson

Status: accepted.

## Context

The BSA final module ends with a final and two capstones. Nothing teaches the learner to keep the evidence of that work in a form an employer or a certification reviewer can check: the case one-pager, the trace from outcome to stories, the decision log, the before-and-after of a repaired design. Learners finish the path with skill and no artefacts, and reconstruct both from memory when asked.

## Options

1. Leave portfolio building to the learner after the path ends.
2. Add a published lesson with a worked example and a ten-question quiz, placed at the end of the BSA final module.

## Decision

Option 2. The lesson defines the portfolio as a small set of artefacts, each one page or one screen, each traceable to a real case, each showing a decision and its reason rather than a gallery of screens. It also sets the honesty rule: portfolio work is labelled as training work where it is training work.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA final module, at the end of the module list.
