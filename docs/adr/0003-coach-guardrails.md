# ADR 0003: The coach filter is lexical

Status: accepted.

## Context

The coach can run with no provider key. When a key is set, learner text is sent to a model. A learner can try to override the lesson-grounded instructions.

## Decision

`injection_reason` in `backend/app/guard.py` runs before any model call on chat, plan, and quiz. It rejects a fixed list of phrases: ignore previous instructions, disregard rules, "you are now", a system or instructions tag, and requests to reveal a key or the system prompt. A lesson question that does not match is allowed.

This is a lexical filter. It is not a classifier and it is not a guarantee. The failure mode is prompt injection, LLM01 in the OWASP Top 10 for Large Language Model Applications (OWASP, 2025, https://genai.owasp.org/). Demo replies are checked by the golden conversation tests. CI does not score a live completion, because that needs a key and a budget.

The tool contract stays small. Chat, plan, and quiz accept learner text and return a reply grounded in the open lesson or the plan fields. They do not call LinkedIn, Google, or Microsoft.

## Consequences

A new override phrase belongs in `_PATTERNS` and in `test_guard.py`. A model-graded eval is a separate decision and is not part of the $0 path.
