# Supervisor DAG

The supervisor runs every new product change through six roles. A feature counts toward the stop rule only when it is merged, the Deploy Cloud Run workflow is green, and a live check shows the behavior on the running service.

## Roles

| # | Role | Prompt | Gate to the next role |
| --- | --- | --- | --- |
| 1 | Solution architect | `docs/supervisor/roles/01-solution-architect.md` | ADR is in `docs/adr/NNNN-*.md` with context, options, decision, contracts, security, $0 cost, and rollout |
| 2 | Senior designer | `docs/supervisor/roles/02-senior-designer.md` | Design note covers UX, components, API schema, migration, test plan, and citations where a learning or model method is used |
| 3 | Implementer | `docs/supervisor/roles/03-implementer.md` | Code and tests match the design. Commit author is venkat. Pull request is open with the four-level checklist filled |
| 4 | Reviewer / tester | `docs/supervisor/roles/04-reviewer-tester.md` | CI is green, the pull request is squash-merged, Deploy Cloud Run is green, and the live check passes |
| 5 | Supervisor | `docs/supervisor/roles/05-supervisor.md` | Ledger row in `docs/supervisor/features.md` records the feature, ADR, PRs, verdict, tests, deploy URL, live check, and skills each role read |
| 6 | Stop | `docs/supervisor/roles/06-stop.md` | Stop only when ledger rows 1 through 100 are merged, deployed, and live-verified |

## Inputs and outputs

- **Input to role 1:** `docs/supervisor/features.md`, open ADRs, and `docs/supervisor/skills/README.md`.
- **Output of role 1:** one ADR. No application code.
- **Input to role 2:** that ADR plus the skill files the routing table names for the designer.
- **Output of role 2:** `docs/supervisor/designs/NNNN-*.md`. No application code.
- **Input to role 3:** the ADR and the design.
- **Output of role 3:** one pull request.
- **Input to role 4:** the pull request, the design, and the four-level checklist in `.github/PULL_REQUEST_TEMPLATE.md`.
- **Output of role 4:** pass, or findings sent back to role 3 (implementation) or role 1 or 2 (design).
- **Input to role 5:** a pass from role 4, including the deploy run URL and the live check.
- **Output of role 5:** one ledger row. Then the next feature, or a retro when two features have just passed.

## Skill routing

Before a role acts, it reads every skill file named for it in `docs/supervisor/skills/README.md`. The supervisor may add an optional skill (`principal-web-analytics-cro`, `website-maintainer`, `gradio-streamlit-ai-apps`) when the feature needs it. The ledger names the skills each role actually read.

Do not recreate `docs/supervisor/skills/*.md` from memory. Pull `main` so the files in the repo are the source.

## Loop rules

- One feature is in roles 1–4 at a time. The supervisor does not start feature N+1 until feature N is pass and recorded.
- A failed review returns to role 3 with the findings. A design miss returns to role 1 or 2. Repeat until pass.
- Merge only when Node tests and lint, Web build, API tests, API tests on Postgres, End-to-end, and Security audit are green.
- Deploy only by the GitHub workflow on `main`. Do not run `gcloud` from the agent. Do not commit secrets.
- Cost stays at the idle floor: Cloud Run min instances 0, no Cloud SQL, no Cloud Build, no new always-on service.
- A feature is user-visible or operator-visible value. Doc-only edits, dependency bumps, renames, and review fixes do not count.
- After every two counted features, the supervisor writes `docs/supervisor/retros/retro-NN.md` and edits the skill files with generic rules learned. That ships as its own pull request and does not count as a feature. Each skill edit appends a line to `docs/supervisor/skills/CHANGELOG.md`.

## What the architect picks next

Prefer a gap a learner or operator hits in the current product: review, plan, quiz, dashboard, certificate, mentor, or deploy safety. Read the ledger so the same feature is not built twice. Leave the five open risk pull requests (readiness storage, JWT runtime guard, Retry-After, review interval, coach guard) to merge on their own green checks. They are not new features.
