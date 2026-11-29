---
name: python-fastapi-api-builder
description: >-
  use this when designing or building a Python API-based app or agent backend
  (FastAPI, async, auth, persistence, tests, OpenAPI, deploy).
---
<!-- Source: reconstructed on 2026-11-28 from the skill-creation conversation and the shared-library catalog description. The shared-library SKILL.md was listed in the catalog but the file was missing on the box, so this is not a byte-for-byte copy of the library file. Replace with the verbatim body if the library file is recovered. -->

# Python FastAPI API builder

Goal: design and ship a Python API that can serve a product UI and agent backends. Prefer FastAPI, async I/O, explicit contracts, and tests that do not call paid APIs.

## 1. Runtime and project layout
- Target Python 3.11+ with type hints, virtual environments, and `pip`/`requirements.txt` or `uv`/`pyproject.toml`.
- Split the app into routers, domain services, persistence, and agent/tool modules. Keep settings in environment variables, never in source.
- Use structured logging and consistent error handling (typed exceptions, problem responses, request IDs).

## 2. FastAPI and REST design
- Define request and response models with Pydantic; validate at the boundary.
- Version the API, use accurate HTTP status codes, and publish OpenAPI (`/docs`, `/openapi.json`) that matches the running app.
- Prefer dependency injection for auth, database sessions, and LLM clients so tests can substitute fakes.

## 3. Async and streaming
- Use `async`/`await` for network-bound work (LLM calls, database, HTTP). One small container should serve many concurrent users.
- Stream long answers with Server-Sent Events so the client can type out tokens instead of waiting for a single block.
- Put slow jobs (plan generation, grading, report export) on background tasks or a queue; do not block the chat request.

## 4. Auth, persistence, and limits
- Verify tokens or session cookies in FastAPI (do not invent a password scheme for a pilot). Enforce per-user rate and token limits.
- Design the data model first (users, sessions, goals, progress). Use migrations (Alembic) for schema changes. Support SQLite for local tests and Postgres in production.
- Keep secrets out of the repo. Read them from the environment or a secret manager.

## 5. Tests and deploy
- pytest for routes and domain logic; mock LLM calls; never pay for real model calls in CI.
- A count on a dashboard is an owner-scoped query. Do not add a second table to store a number the rows already imply.
- If the client must show a correct answer, return that text on the graded response. Do not expect the public payload to still contain the key.
- Declare a fixed path such as `/read-all` before a path that contains `{id}`. Otherwise the fixed word is captured as the id and the bulk action 404s. A bulk update still filters by the signed-in owner.
- Include a health endpoint, Docker packaging, and a simple way to run the API plus any web client locally (compose or scripts).
- Before merge: OpenAPI is current, tests pass, and demo mode still works without an API key.

## Output
A working API with models, tests, OpenAPI, and run instructions. Note any decisions that affect cost, auth, or data retention.
