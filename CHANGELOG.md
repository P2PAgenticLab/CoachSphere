# Changelog

## Unreleased

### Added

- GitHub Actions runs the Node test suite, ESLint, and the FastAPI pytest suite on every pull request.
- The two Pega case-management lessons now have 10-question quiz banks.
- The two Pega platform-basics lessons now have 10-question quiz banks.
- Daily quizzes grade all ten questions with an explanation each, and a score under 70 percent repeats that topic the next day.
- The two Python fundamentals lessons now have 10-question quiz banks.
- A saved intake skips plan questions the profile already answered, including the target role and rated skills.
- The two Pega data-model lessons now have 10-question quiz banks.
- The two Pega UI lessons now have 10-question quiz banks.
- The two Python intermediate lessons now have 10-question quiz banks.
- The two Pega decisioning lessons now have 10-question quiz banks.
- The two Pega integration lessons now have 10-question quiz banks.
- The two Pega reporting lessons now have 10-question quiz banks.
- The two Pega security lessons now have 10-question quiz banks.
- The two Pega certification lessons now have 10-question quiz banks.
- The two advanced Python lessons now have 10-question quiz banks.
- The two applied Python lessons now have 10-question quiz banks.
- A Pega BSA module teaches case design and DCO, with 10-question banks and a Salesforce BSA gap test.
- A four-week plan has a Friday checkpoint each week and a final assessment that passes at 80 percent.
- A passing final assessment issues a P2P Agentic AI certificate PDF and a public verify page.
- LinkedIn sign-in uses OpenID Connect when configured, and stays off when the client id is unset.
- Pega Academy courses are a curated catalog and are attached to plan days for the matching role.
- Cloud Run deploy is a non-root image and the workflow stays skipped until the GCP repository variables are set.
- Pega BSA now includes App Studio, user stories, Constellation, and CPBA prep, each with a 10-question bank.
- Each sprint day shows its lesson, a Pega Academy link, and a 10-question quiz. A score under 70 percent repeats that topic the next day and can be saved on the dashboard.
- A two-year SQL background still needs Python and FastAPI, and two new lessons teach that path.
- API tests check that a plan, intake, quiz trend, and certificate stay on the learner who created them.
- SEED_DEMO=1 creates the Koteswar demo learner, and the README shows docker run for the API.
- Production refuses SEED_DEMO and the demo password. Login is rate limited, and responses send security headers.
- Local development stays on SQLite. Docker Compose and CI can run the same API tests on Postgres.
- Admins can download cohort progress as CSV. Other learners cannot.
- Python fundamentals and intermediate each add a lesson, and a Pega developer module covers CSA build practice and CSSA design, each with a 10-question bank.
- The API coach returns structured plans and quizzes from OpenAI, Anthropic, or Gemini. With no key it stays on the demo plan. Each learner has a daily token cap, and live calls log their cost.
- Pega decisioning and integrations each add a practice lesson, and Python adds async and pytest deep-dives, each with a 10-question bank.
- Cloud Run docs describe the Cloud SQL connector socket and an Alembic job to run before a revision takes traffic.
- `POST /v1/coach/chat` streams a lesson tutor over SSE and cites excerpts from that lesson. Demo mode still answers with no key.
- A mocked-LLM eval walks Pega BSA, Pega CSA, Python backend, and data engineer intake goals into a four-week plan.
- Each request gets a JSON log line with a request id. Admins can read tokens and cost per learner per day from `/v1/admin/usage` and `/metrics`.
- Pega reporting and security each add a practice lesson, and Python adds OOP and typing practice, each with a 10-question bank.
- The lesson page chat panel consumes that stream and shows citations. Conversational intake asks for the target role, technologies and years, then a level per technology, and calls the coach for a plan.
- Text on copper meets WCAG AA contrast. The track control is labeled, a skip link targets the lesson, and the lesson tabs move with the arrow keys.
- A daily reminder email stays off until SMTP_HOST is set. The reminder route returns the message without sending when SMTP is empty.
- A plan can be shared with a LinkedIn compose URL that carries the summary, and downloaded as a PDF. Neither path posts to the LinkedIn API.
- Playwright walks sign-up, conversational intake, a lesson quiz, the dashboard, and a certificate. The dashboard can issue the certificate after an 80 percent final.
- Quizzes can include a scenario and a multi-select question. Daily sets are ordered from a seed and avoid repeating the previous day's questions when the bank allows it.
- Pega BSA adds a requirements workshop and a DCO practice, and Python adds a pandas lesson. Each has a 10-question bank.
- An Agentic AI starter publishes lessons on model calls, retrieval, tools, agents, and evaluation, each with a 10-question bank, and maps them to the AI engineer role.
- Mock interviews for Pega BSA, Pega CSA, and Python backend score from a rubric and stay in demo mode without a model key.
- Organizations and cohorts keep P2P and client teams apart. An admin sees only their org, and an invite link joins the right cohort.
- Certificates can be issued for Python, Pega BSA, Pega CSA, or Agentic AI. A request without a track still uses the plan title.
- Each Python lesson has browser coding labs. Hidden tests run in Pyodide, and the score is saved on the dashboard. The server does not execute the code.
- An admin can preview and import a lesson with a 10-question bank from YAML or CSV. The lesson is saved only for that admin's organization.
- A learner can export their data and delete the account. The export leaves out the password hash, and deletion removes the learner's rows.
- A Cloud and DevOps starter publishes Docker, CI/CD, and Cloud Run lessons, each with a 10-question bank, mapped to the Cloud and DevOps Engineer role.
- The dbt and Snowflake track uses 10-question banks, skill ids, and a published analytics module for layers, incremental models, snapshots, cost, and a project review.
- An organization can have a seat limit. An admin can see how many seats are used. Invites and signups stop when the limit is full. There is no billing integration.
- A resume PDF or pasted job description yields skill gaps against a target role. The check is a heuristic without a key and can use a model when one is configured. The result feeds the plan builder.
- Pega LSA adds lessons on reuse, enterprise reporting, and guardrails, each with a 10-question bank. A behavioral interview has its own 10-question rubric and stays in demo mode.
- Intake, the lesson, the quiz, and the dashboard wrap on a phone-width screen. A Playwright check uses a mobile viewport.
- A cohort leaderboard shows streak and completion only for learners who opt in, and only inside their own organization.
- CI runs npm audit, pip-audit, and bandit, and scans the tree for credential shapes. Dependabot opens weekly update checks. PyJWT is bumped to 2.15.0. Pytest and Starlette stay pinned, with those advisories listed in backend/security-ignore.txt.
- The active sprint plan can be downloaded as an iCalendar file with one all-day event per study day.
- Dependabot ignores semver-major updates. Majors are upgraded on purpose, and that policy is written in docs/dependencies.md.

- The landing page names the P2P Softtek tracks and certificates. A first-run tour walks through a lesson, the plan, and the certificate, and it stays dismissed after Skip.

- Admins can read a cohort funnel from sign-up through intake, plan, first quiz, checkpoint, and certificate, and download it as CSV. The counts stay inside the admin's organization.

- SQLAlchemy is 2.1.9 with the asyncio extra, so greenlet is installed and the async engine can start.

- Python adds a FastAPI capstone starter, and Pega integrations add queue processors and job schedulers. Each lesson has a 10-question bank.
- Each of Python, Pega BSA, Pega CSA, Agentic AI, Cloud/DevOps, and dbt has a capstone brief and rubric. A link or write-up is reviewed in demo mode, or by a model when one is configured. A passing capstone is averaged into that track's certificate.
- An organization admin can name a mentor and assign learners in that organization. The mentor can see those learners and comment on a plan or a capstone.
- Missed quiz questions become a review deck. A card is due the day you miss it, stays due tomorrow if you mark it again, and waits longer when you mark it good.
