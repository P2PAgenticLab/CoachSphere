# ADR 0015: Announce coach status on the lesson

Status: accepted.

## Context

The lesson coach shows "The coach is writing…" while a reply is in flight, and "Sign in to talk to the coach on this lesson." when there is no token. Those lines are ordinary text. A screen reader can miss them. The send still does not call the model without a token.

## Options

1. Leave the lines silent.
2. Mark the writing line polite and the error assertive.

## Decision

Option 2. No second copy of the text is added, so an existing text query still matches one node.

This is status messages, success criterion 4.1.3 in Web Content Accessibility Guidelines (WCAG) 2.2 (W3C, 2023, https://www.w3.org/TR/WCAG22/#status-messages). The coach contract is unchanged: demo mode needs no key, and a signed-out learner does not start a model call.

## API and data

No new route and no migration. No new service. Min instances stay 0.

## Security

The sign-in check stays before the request. The announcement does not reveal a prompt or a key.

## Rollout

Ship on the lesson coach panel.
