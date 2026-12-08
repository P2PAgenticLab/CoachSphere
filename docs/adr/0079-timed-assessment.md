# ADR 0079: Add a timed candidate assessment per profile

Status: accepted.

## Context

Each profile (Pega BSA, Pega CSA, Python backend, behavioral) has a practice interview: the learner reads prompts, writes answers, and a keyword rubric scores them on the spot. Practice stores nothing, has no clock, and gives no verdict, so a manager cannot use it to assess a candidate. The learning side is Khan Academy shaped — lessons, quizzes, a dashboard — and the user asked for the matching HackerRank shape beside it: a timed, graded assessment per profile whose result a manager can read.

## Options

1. Add timing and storage to the practice interview routes.
2. Add a separate assessment surface that reuses the interview banks: one assessment per role, a server-side deadline, a stored attempt, and an admin results list.

## Decision

Option 2. Practice stays practice. The assessment is a new module, `backend/app/assessments.py`, holding one assessment per role in `app.interview.ROLES`. Pega BSA is built in full; the other three roles ship with the same shape so no profile is left without one.

Each assessment has ten questions, a 45-minute limit, and a 70 percent pass bar. Multiple choice questions are new and score exactly. Short answers reuse the role's interview bank prompts and score by that bank's keyword rule: the share of the question's keywords found in the answer (case-insensitive substring) — all of them is full marks, some is that fraction, none is zero. Every question is worth the same share of the total, and the score is the mean of the ten question scores as a percent.

Three rules keep the verdict honest:

- **Deadline.** The server stamps `started_at` when the attempt starts; the deadline is the start plus the time limit. A submission after the deadline is still scored and stored, flagged `late`, and a late paper cannot pass, however good the answers.
- **One active attempt.** Starting an assessment returns the learner's open attempt for it if one exists instead of opening a second clock. A submitted attempt cannot be resubmitted (409), and an attempt is only visible to the learner who owns it.
- **Keys stay on the server.** Question lists served to the browser carry no `correctChoiceId` and no keywords. Explanations are released only in the submit response, after the paper is in.

## API and data

New routes: `GET /v1/assessments` (the signed-in learner's list, with their latest attempt summary), `POST /v1/assessments/{id}/start`, `POST /v1/assessments/{id}/submit`, and `GET /v1/admin/assessments` (submitted attempts for managers). One new table, `assessment_attempts`, through migration `022_assessment_attempts` (down_revision `021_review_explanation`): id, user, assessment id, role, start and submit stamps, score, passed, late, and the answers as JSON. SQLite local works through the same Alembic path every other table uses, and the model is a plain SQLAlchemy model so `create_all` test paths see it too. No new service. Min instances stay 0. Cost stays $0: scoring is string matching, no model call.

## Security

The answer keys never leave the server (above). Starting and submitting require the learner's own sign-in, and an attempt id owned by someone else reads as not found. The admin list uses the existing `current_admin` dependency and is org-scoped the same way the admin learner list is: an admin with an org sees only that org's learners; the platform admin sees all.

## Rollout

The learner surface is a new `/assess` page beside `/interview`. Managers read results from `GET /v1/admin/assessments`; the admin screen itself is not touched in this change. Retakes are a fresh start after a submission — the previous verdict stays on record.
