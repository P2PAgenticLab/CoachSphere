# Feature ledger

Counted features start at 1 after the supervisor DAG is in place. In-flight work that landed before this ledger (the web image typecheck, the role Goal list, ADR 0001, and the builder skill files) is not a counted feature.

Columns: number, feature, ADR, pull requests, review verdict, tests added, deploy run URL, live-verified, skills each role read.

| # | Feature | ADR | PRs | Review | Tests added | Deploy run | Live | Skills used |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Review answer stays hidden until the learner asks | [0004](../adr/0004-review-reveal.md) | [#208](https://github.com/P2PAgenticLab/CoachSphere/pull/208) | pass | API review cards store and backfill the answer; unit test for choice, multi-select, and sample text; Playwright review-reveal | [46235457516](https://github.com/P2PAgenticLab/CoachSphere/actions/runs/46235457516) | yes | Architect: principal-application-architect, agentic-app-architect, agentic-learning-app-builder, llm-api-cloud-run-production. Designer: ai-research-phd-level, agentic-learning-app-builder, nextjs-react-architect, python-fastapi-api-builder, principal-web-compliance-accessibility. Implementer: senior-software-engineer, python-fastapi-api-builder, nextjs-react-architect, llm-api-cloud-run-production. Reviewer: senior-software-engineer, principal-application-architect, principal-web-compliance-accessibility, ai-research-phd-level. |

Count so far: 1 of 100.

Live check for feature 1: Playwright `e2e/review-reveal.spec.ts` passed against the deployed web and API. API revision `coachsphere-api-00009-b9v`. Web revision `coachsphere-web-00007-xtr`. `/readyz` reported migration `020_review_answer`.
