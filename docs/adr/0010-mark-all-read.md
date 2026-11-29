# ADR 0010: Mark every notification read at once

Status: accepted.

## Context

Each notification has its own Mark read button. A learner with a plan-day note, a mentor comment, and a certificate has to clear them one by one.

## Options

1. Leave the per-item button as the only control.
2. Add Mark all read, and keep the per-item button.

## Decision

Option 2. `POST /v1/me/notifications/read-all` sets `read` on that learner's unread rows and returns how many changed. The button is shown only when something is unread.

## API and data

No migration. The route is declared before the per-id route so `read-all` is not treated as an id. No new service. Min instances stay 0.

## Security

The update is filtered by the signed-in user. Another learner's rows are not changed.

## Rollout

Ship on the notifications page. This is an operator-and-learner convenience. It is not a learning method.
