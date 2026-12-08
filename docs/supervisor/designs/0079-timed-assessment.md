# Design 0079: Timed candidate assessment

ADR: `docs/adr/0079-timed-assessment.md`.

## UX

Learners open `/assess`. The page lists the assessment for each profile — title, time limit, pass bar, and the learner's latest verdict if they have one. Start opens the paper: multiple choice questions as radio choices, short answers as text areas, and a countdown that runs from the server deadline, not from a clock the page invents. Submit shows the score, the pass or fail, a late note when the paper came in after the deadline, and one explanation per question. The page follows the `/interview` page's shape and components: same shell, same buttons, `apiFetch` for every call.

## API

- `GET /v1/assessments` — the four assessments with question counts and the caller's latest attempt summary. No keys.
- `POST /v1/assessments/{id}/start` — opens (or returns the open) attempt and serves the questions without keys, plus `startedAt` and `deadline`.
- `POST /v1/assessments/{id}/submit` — body is the attempt id and the answers. Scores on the server, stores the verdict, returns score, passed, late, and per-question explanations. A second submit on the same attempt is a 409.
- `GET /v1/admin/assessments` — admin only, org-scoped, submitted attempts newest first: learner email and name, assessment, score, passed, late, submitted at.

## Data

One table, `assessment_attempts`, migration `022_assessment_attempts`. Definitions stay as data in `backend/app/assessments.py`; short answers point back at the interview banks instead of copying their prompts. No other table changes.

## Tests

API tests cover: the list and the start response hide the keys; start stamps a 45-minute deadline and returns the same attempt twice; a known-good answer set scores 100 and passes; a known-bad set scores 0 and fails; a resubmit is refused and another learner's attempt is not found; a paper submitted after a moved-back start is scored, flagged late, and cannot pass; a learner is refused the admin list; the platform admin sees a submitted attempt; and an org admin sees their own org's attempts and not another org's.

## Accessibility

The countdown is text, not color alone, and the verdict is written out as words ("Passed", "Not yet") beside the score. Questions use the same labelled fields as the interview page.

## Learning basis

A timed, graded paper beside untimed practice separates rehearsal from evidence: the practice interview stays the place to be wrong cheaply, and the assessment is the attempt a manager can trust, because the clock and the key never left the server.
