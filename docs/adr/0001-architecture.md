# ADR 0001: CoachSphere architecture

Status: accepted.

## Context

CoachSphere is a learning app for P2P Softtek. A learner gets a role plan, lessons, quizzes, a coach, and a certificate. The system has to run with no API keys in demo mode and idle at the Cloud Run free floor (minimum instances 0).

## Decision

The running system has four layers.

**Browser.** Next.js App Router (`src/app`). Pages are React server or client components. Lesson and plan state that must survive a refresh is in `localStorage`. The production build is a standalone image (`Dockerfile.web`) that listens on `PORT`.

**API.** FastAPI in `backend/app`. Routers are the edge. Domain helpers (`month2`, `guard`, `certificate_pdf`, `review` scheduling) sit behind them. SQLAlchemy models and Alembic are the persistence edge. Settings come from the environment (`backend/app/config.py`), which is the 12-factor config.

**Content.** Published lessons are JSON plus markdown under `content/subjects`. Roles and skills are `content/taxonomy`. The catalog is loaded in-process. It is not a database table.

**Hosting.** Two Cloud Run services, `coachsphere-api` and `coachsphere-web`, in `us-west1`, 512Mi, minimum 0, maximum 2. GitHub Actions builds the images with `docker build` and pushes to Artifact Registry. Workload Identity Federation is limited to this repository. `DEPLOY_DB=postgres` is the switch for a one-off Alembic job. SQLite migrations run inside the API process because a separate job would write a disk that no request can see.

Authentication is an Argon2 password hash and a JWT. Email verification and password reset stay off the network unless `SMTP_HOST` is set. The coach calls a model only when a provider key is set. Otherwise it answers from the lesson text.

## Learning and model methods already in the code

These are descriptions of what the code does, not a claim that the code is a full implementation of the cited work.

**Mastery gate.** A lesson quiz passes at two thirds correct (`PASS_RATIO` in `src/lib/grading/grade.ts`). A certificate is issued only at 0.8 or above. Bloom's mastery learning treats a public performance criterion as the bar for moving on, rather than time in a course (Bloom, B. S. (1968). Learning for mastery. *Evaluation Comment, 1*(2), 1–12). The two numbers are product choices. They are not a fitted psychometric model.

**Spacing.** A missed quiz item becomes a review card due today. Grading it "again" sets the interval to 1 day. Grading it "good" doubles the interval (`grade_review` in `backend/app/routers/accounts.py`). That is a two-box Leitner schedule (Leitner, S. (1972). *So lernt man lernen*. Herder). It is not SM-2 (Wozniak). The spacing effect itself, that a gap between reviews beats massed practice for later recall, is reviewed by Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., and Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin, 132*(3), 354–380.

**Coach boundary.** `injection_reason` in `backend/app/guard.py` rejects a short list of instruction-override phrases before any model call. That is a lexical filter, not a classifier. The relevant failure mode is prompt injection, listed as LLM01 in the OWASP Top 10 for Large Language Model Applications (OWASP, 2025, https://genai.owasp.org/). Demo-mode replies are checked by the golden conversation tests. A live model is not scored in CI.

## Top 5 risks

1. **SQLite on Cloud Run is not durable.** The instance disk is private to that process. A restart or a second instance drops or splits learner rows. The migrate job cannot fix this, because it would write a different disk. **Fix:** `/readyz` reports `storage: "ephemeral"` for SQLite and `storage: "durable"` for Postgres, and the process logs one warning at startup. Real learners need `DEPLOY_DB=postgres` and a Neon or Supabase URL. The probe stays green on SQLite so the current staging service can boot.

2. **The dev JWT is a known string.** `jwt_secret` defaults to `dev-only-change-me`. If `ENV` is `staging` or `production` and that default is still in place, anyone can mint a session. **Fix:** refuse to start in those environments when the secret is the default.

3. **Rate limits do not cross instances.** `allow` in `backend/app/rate_limit.py` keeps timestamps in one process. Two instances mean two budgets. A shared store would cost money, so we do not add one. **Fix:** 429 responses include `Retry-After: 60`, and this ADR records the per-process bound. The Cloud Run ceiling is two instances.

4. **The review interval is not a calibrated spacing model.** Doubling is easy to explain and easy to game (one "good" jumps from 1 day to 2, 4, 8). Cepeda et al. (2006) describe gaps that depend on how long the learner must remember. We do not estimate that horizon. **Fix:** name the rule in `next_interval_days` and lock it with a unit test, so a later change cannot silently become SM-2 or a fixed 1-day loop. ADR 0002 records the choice.

5. **The coach filter is a phrase list.** A paraphrase that avoids those patterns reaches the model. There is no CI score for a live completion. **Fix:** ADR 0003 states the contract (lesson-grounded reply, filter first, demo mode with no key) and a unit test locks each current pattern. Adding a model-graded eval needs a key and a budget, so it stays out of the $0 path.

## Consequences

New design choices go in `docs/adr/NNNN-*.md`. Pull requests use `.github/PULL_REQUEST_TEMPLATE.md`, which asks for a senior pass, an architecture pass, a learning-app pass, and a citation when a learning or model technique is introduced.
