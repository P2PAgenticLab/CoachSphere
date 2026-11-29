# ADR 0023: Teach comprehensions as a published Python lesson

Status: accepted.

## Context

Intermediate Python teaches classes, files, and pytest before a learner has a page on the expression that builds a new list or dict. A comprehension used only to print, or one that mutates the input, is a common review comment.

## Options

1. Leave comprehensions as something the learner meets inside another lab.
2. Add a published lesson with a worked example, two coding labs, and a ten-question quiz, placed after Objects, files, tests, and packaging.

## Decision

Option 2. The lesson covers a filtered list, a dict comprehension, and when a plain loop is the right tool. The labs ask for squares and for scores that clear a bar.

One worked example, then a quiz, follows Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214. This lesson does not measure a gain.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz key stays in the lesson file the server grades. Nothing new is secret.

## Rollout

The lesson is published in Intermediate Python, after Objects, files, tests, and packaging.
