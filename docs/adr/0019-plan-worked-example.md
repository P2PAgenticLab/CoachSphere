# ADR 0019: The plan names a worked example before the quiz

Status: accepted.

## Context

A personal-plan lesson task says "Study the lesson and take its quiz." When the page has a marked worked example, that sentence skips the step the lesson was written for: study the example, then try the quiz.

## Options

1. Keep one sentence for every lesson.
2. When the published page has a Worked example heading, the lesson task and the quiz task say to read that example first.

## Decision

Option 2. The catalog summary carries `hasWorkedExample`. The plan reads that flag. Lessons without the heading keep the existing sentence.

Studying an example before solving a new problem is the worked-example sequence in Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This change orders the plan. It does not measure a gain.

## API and data

No new route and no migration. The flag is derived from the lesson markdown at catalog load. No new service. Min instances stay 0.

## Security

The flag is a boolean. It does not expose the quiz key.

## Rollout

Any published lesson with a `## Worked example` heading gets the sentence. Others do not.
