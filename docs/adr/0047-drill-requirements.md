# ADR 0047: Teach the requirements misses drill as a published Pega BSA lesson

Status: accepted.

## Context

The BSA module teaches requirements through DCO and a workshop. It never drills the failures. The same three misses return in real requirements work: a requirement with no stage, a decision with no value, and a promise with no measure. They are usually found by builders or testers, weeks after the workshop that wrote them.

## Options

1. Leave missed requirements to be caught in review and UAT.
2. Add a published lesson with a worked example and a ten-question quiz, placed after A BSA scope interview.

## Decision

Option 2. The drill works from requirements in the shapes they actually fail in, names the three miss shapes, and rewrites each one against the bar in the room. The worked example drills three requirements: a speed promise given a goal time, an approval given its threshold value, and a retention line sent back to its policy owner.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in the Pega business architect module, after A BSA scope interview.
