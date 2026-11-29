# ADR 0017: The coach walks a worked example from the open lesson

Status: accepted.

## Context

The demo coach can explain the opening of a lesson or ask a quiz question. It cannot walk a marked example. A learner who says "show me a worked example" gets a general explanation, which may skip the example the page already wrote.

## Options

1. Keep example requests on the explain path.
2. When the message asks for a worked example, quote the `## Worked example` section and say it is not the quiz key. If the page has no such section, say so and offer a quiz instead.

## Decision

Option 2. The section is copied from the open lesson. The reply does not include the answer key. Demo mode still needs no model key. A signed-out learner still cannot send.

Worked examples give a completion to study before the learner solves a new problem (Atkinson, R. K., Derry, S. J., Renkl, A., and Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. *Review of Educational Research, 70*(2), 181–214). This coach quotes the page's example. It does not generate a new one and does not measure a gain.

## API and data

No new route and no migration. `POST /coach/chat` in demo mode recognizes the example intent. No new service. Min instances stay 0.

## Security

The reply is lesson text the learner already has open. Injection filtering still runs first. No key is required or logged.

## Rollout

Any published lesson can add a Worked example heading. Lessons without it get the explicit fallback.
