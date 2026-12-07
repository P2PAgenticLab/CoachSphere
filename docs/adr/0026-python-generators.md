# ADR 0026: Teach generators as a published Python lesson

Status: accepted.

## Context

Advanced Python teaches async and typing before a page on `yield`. A learner who needs a second pass, or a write that must happen, will reach for a generator and get silence or an empty second walk.

## Options

1. Leave `yield` inside the async page.
2. Add a published lesson with a worked example, two coding labs, and a ten-question quiz, placed after the async and typing overview.

## Decision

Option 2. The lesson covers a lazy generator, a single walk, and why a required side effect should not hide behind `yield`. The labs ask for a generator of counts and a generator of error lines.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in Advanced Python, after Async, typing, and performance.
