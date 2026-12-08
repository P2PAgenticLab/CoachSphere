# ADR 0078: Admins can open one learner's progress dashboard

Status: accepted.

## Context

Once a learner creates a profile and starts progressing, a manager needs to see that progress, not just a row in a list. The learner already has a dashboard (`GET /v1/me/dashboard`) with the plan title, percent complete, streak, hours, weak topics, due reviews, and certificate. The admin page lists every learner in the admin's org with percent complete, streak, hours, and certificate, and exports that list as CSV — but there is no way to open one learner and see the rest: no plan title, no weak topics, no due reviews. A manager preparing a check-in has to ask the learner to read their own dashboard out loud.

## Options

1. Leave the admin page as a flat list with CSV export.
2. Add an admin-only drill-down endpoint that returns the same dashboard the learner sees, scoped to the admin's org, and open it from the learner's row on the admin page.

## Decision

Option 2. `GET /v1/admin/learners/{learner_id}/dashboard` reuses the existing `_dashboard_for` helper, so the admin sees exactly the numbers the learner sees — one definition of progress, not two. The response adds the learner's id, email, and display name so the page can head the panel without a second call. The learner list rows also gain the plan title, which `_learner_page` already computes.

## API and data

One new route on the existing accounts router. No migration and no new model: the dashboard is assembled from the plan, quiz, study, certificate, lab, mentor grade, and review card rows that already exist. No new service. Min instances stay 0.

## Security

The route depends on `current_admin`, so a signed-in learner gets 403, including for their own record. The lookup is org-scoped the same way the learner list is: when the admin belongs to an org, a learner outside that org returns 404, the same answer as a learner who does not exist, so the route does not confirm accounts in other orgs. Platform admins with no org keep the list's existing behaviour and can open any learner.

## Rollout

The endpoint ships with the admin page change: each learner row gains a Plan column and a View button that opens the drill-down panel. The CSV export and the usage table are unchanged.
