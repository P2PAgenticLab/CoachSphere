# ADR 0016: Teach exceptions and with as a published Python lesson

Status: accepted.

## Context

The Python fundamentals module jumps from first programs to a checkpoint and then to lists. Learners meet `int()` and files before they have a page on what to do when the text is bad or the file must still close.

## Options

1. Leave that gap and hope the checkpoint mentions it.
2. Add a published lesson with a worked example and a ten-question quiz, placed after first programs.

## Decision

Option 2. The lesson shows a narrow `except ValueError`, `else` for the success path, and `with` for closing a file. The worked example is marked in the page. The quiz has ten questions, including one short answer, and does not repeat another Python prompt.

Worked examples followed by a problem to solve beat studying a solution with no problem (Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214). This lesson includes one worked example and a quiz. It does not measure a gain against a lesson that lacks the example.

## API and data

No new route and no migration. The lesson is content on disk. No new service. Min instances stay 0.

## Security

The quiz answer key stays in the lesson file the server grades. The public page does not add a new secret.

## Rollout

The lesson is published in the fundamentals module, after First Python programs.
