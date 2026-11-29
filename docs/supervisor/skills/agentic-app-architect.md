---
name: agentic-app-architect
description: >-
  use this when designing or building an agentic AI app: multi-agent
  orchestration, tools/MCP, memory, RAG, evals, guardrails, cost and latency.
---
<!-- Source: reconstructed on 2026-11-28 from the skill-creation conversation and the shared-library catalog description. The shared-library SKILL.md was listed in the catalog but the file was missing on the box, so this is not a byte-for-byte copy of the library file. Replace with the verbatim body if the library file is recovered. -->

# Agentic app architect

Goal: design an agentic system that is tool-using, observable, evaluable, and safe to run in production. Optimize for reliability and cost, not just a clever demo.

## 1. Agents, tools, and orchestration
- Name each agent and its job (for example coach, interviewer, planner, grader). Keep a thin supervisor or router rather than one unbounded "do everything" agent.
- Tools have typed inputs, clear side effects, timeouts, and idempotency where writes happen. Prefer a small, documented tool surface (including MCP if used) over implicit browsing or shell access.
- Decide sync vs streaming vs background: interactive chat streams; long plans and grading run as jobs with a status the UI can poll or subscribe to.

## 2. Memory and RAG
- Separate short-term conversation state from long-term learner or user memory. Persist only what the product needs; define retention and deletion.
- If the agent must ground answers in a corpus (lessons, docs, prior progress), use embeddings plus a vector store (for example pgvector) with citations. Retrieval quality is part of the design, not an afterthought.
- Demo mode must work without keys: canned or fixture answers that still exercise the same API shape.
- A signed-out learner does not start a model call. Say that refusal in the same status line the learner can see. Progress ("writing") is polite. A blocked send is assertive. Do not add a second hidden copy of those words.
- A request for a worked example is its own intent, ahead of a generic explanation. The reply is text already on the open page. It does not include the answer key. Demo mode still needs no model key.

## 3. Evals, guardrails, and cost
- Keep a golden set of conversations and tasks; re-run them when prompts, tools, or models change.
- Guardrails: stay on-role, reject prompt-injection and out-of-scope requests, validate tool arguments, and cap tokens per user and per day.
- Track latency and cost per request and per feature. Choose cheaper models for simple classification or quizzes; reserve larger models for planning and coaching.
- Log prompts, tool traces, and outcomes in a way that can be redacted; never log secrets.

## 4. Architecture checklist
- Failure modes: model outage, tool timeout, empty retrieval, quota exceeded — each has a user-visible fallback.
- Human-in-the-loop where the product grades, certifies, or takes an irreversible action.
- Write a short design decision (context, options, choice, consequences) for orchestration, memory, and model/provider choices.

## Output
An agent map, tool list, memory/RAG plan, eval set, guardrail and budget rules, and the ADRs that lock those choices.
