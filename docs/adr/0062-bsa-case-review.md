# ADR 0062: Teach the case design review checklist as a published Pega BSA lesson

Status: accepted.

## Context

The BSA checkpoints module teaches Friday traces of a case and a scope line. It does not teach the review a BSA runs on a case design before build starts: outcome stated, stages named by the business, the deciding field visible, every alternate rejoining, every stage owned. Without a checklist, reviews wander into taste, and the structural misses — the alternate that never rejoins, the field no view shows — survive into build.

## Options

1. Leave case design review as an unstructured walkthrough led by whoever is senior in the room.
2. Add a published lesson with a worked example and a ten-question quiz, placed after Friday checkpoint: the scope line in the BSA checkpoints module.

## Decision

Option 2. The lesson states the checklist in the order a reviewer runs it, and shows a review that finds two structural defects and passes the rest. The worked example is a loan case design review.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the BSA checkpoints module, after Friday checkpoint: the scope line.
