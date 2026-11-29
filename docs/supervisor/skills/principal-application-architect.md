---
name: principal-application-architect
description: >-
  use this when making application, solution or principal-level architecture
  decisions: system design, ADRs, scalability, reliability, cost, build-vs-buy,
  tech strategy.
---
<!-- Source: reconstructed on 2026-11-28 from the skill-creation conversation and the shared-library catalog description. The shared-library SKILL.md was listed in the catalog but the file was missing on the box, so this is not a byte-for-byte copy of the library file. Replace with the verbatim body if the library file is recovered. -->

# Principal application architect

Goal: make application and solution decisions that will still hold as the product grows. Record them, keep cost visible, and prefer simple designs that meet the current constraint set.

## 1. System design
- Draw the boundary: clients, API, agents/workers, data stores, identity, secrets, and external providers (LLM, LinkedIn, email, payments).
- Choose sync, streaming, and async jobs deliberately. Prefer a modular monolith until a genuine scale or team boundary requires a split.
- Design APIs and data models for the real workflows (intake, plan, quiz, progress, certificate), not for a generic CRUD scaffold.
- Plan for environment separation (local, dev, prod) and for data that must survive process restarts (never rely on a container-local file in production).
- Say on the readiness check whether storage is ephemeral or durable. Do not fail that probe solely because a pilot is still on a local file, or the current service cannot boot. Real learners still need a shared database.

## 2. Quality attributes
- Scalability: scale to zero for a pilot when idle; cap max instances; tune concurrency and timeouts for SSE and background work.
- Reliability: health checks, retries with jitter for idempotent calls, graceful degradation when a model or dependency is down, backup and rollback (Cloud Run revisions, database backups).
- Security and privacy: least-privilege service accounts, secrets in a secret manager, authn/authz on every route, data minimization, and a clear retention story.
- Observability: request IDs, structured logs, error reporting, and enough traces to debug an agent turn.

## 3. Cost, build-vs-buy, and strategy
- Estimate monthly cost at pilot and at first real-learner scale (compute, database, LLM tokens, egress). Prefer free or near-zero tiers for a pilot, with a budget alert from day one.
- Build-vs-buy: auth, email, and hosted Postgres are usually buy; the coaching loop, plans, and skills taxonomy are the product and should be built.
- Do not introduce a vendor or platform that the team cannot operate or afford.

## 4. Design decision records
- For each significant choice, write an ADR: context, options, decision, consequences, and how to revisit it.
- Keep ADRs short and in the repo. Update them when the decision changes; do not leave stale architecture in a slide deck only.

## Output
A current architecture picture, ADRs for the decisions that matter, a cost and risk list, and a recommendation that fits the launch constraint (including a $0 or tight budget target when that is required).
