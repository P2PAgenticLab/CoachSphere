---
name: llm-api-cloud-run-production
description: >-
  use this when building and shipping a Python FastAPI LLM/agent app to
  production on Google Cloud Run: async, SSE streaming, LLM SDKs, cost control,
  Postgres, auth, Docker, CI/CD, testing, minimal UI, prod hygiene.
---
<!-- Source: reconstructed on 2026-11-28 from the skill-creation conversation and the shared-library catalog description. The shared-library SKILL.md was listed in the catalog but the file was missing on the box, so this is not a byte-for-byte copy of the library file. Replace with the verbatim body if the library file is recovered. -->

# Python LLM API to production on Cloud Run

Goal: take a FastAPI LLM or agent app from a passing local test to a production Cloud Run service that is cheap to idle, secret-safe, and observable. This is a launch checklist, not a reason to skip local tests.

## 1. Core Python and FastAPI
- Python 3.11+ with types, virtual environments, and a locked dependency file.
- Async I/O for LLM and database calls so one small container can serve many users.
- FastAPI routes, Pydantic models, validation, OpenAPI, SSE streaming for live coach output, and background tasks for slow jobs such as plan generation.
- Structured logs and consistent error handling, including request IDs.

## 2. LLM integration and cost control
- Support at least one of OpenAI, Anthropic, or Gemini behind a provider switch. Manage system prompts and conversation history explicitly.
- Prefer structured output (JSON mode or parsed Pydantic) for plans, quizzes, and grades.
- Token counting, per-user and daily caps, caching where it is safe, and cheaper models for simple tasks.
- Optional embeddings plus a vector store (pgvector or equivalent) for RAG over lessons or progress.
- Guardrails: stay on-role as a coach, reject bad or injected inputs, and fail closed when quotas are exceeded.
- A hard monthly cap and alert on the LLM billing account. Demo mode must work with no API key.

## 3. Data, auth, and Docker
- Postgres in production (Cloud SQL, or a free hosted option such as Neon or Supabase). Schema, migrations, backups. SQLite is for local tests only — container filesystems do not survive restarts.
- Sign-in via a standard provider or first-party auth that is actually tested. Validate JWTs or sessions in FastAPI; apply per-user rate limits.
- Multi-stage Dockerfile, `.dockerignore`, non-root user, honor `PORT`. Test with `docker run` and environment-based config.

## 4. Google Cloud Run, CI/CD, and tests
- `gcloud` project, billing, and a budget alert from day one.
- GitHub Actions (or Cloud Build) builds the image, pushes to Artifact Registry, and deploys to Cloud Run. Prefer keyless auth (Workload Identity Federation).
- Cloud Run config: min instances 0 for a pilot, a capped max, memory/CPU, concurrency, and timeouts long enough for SSE. Separate dev and prod services when both exist.
- Secret Manager for API keys and signing secrets — never in code or the repo.
- Cloud Logging and Error Reporting.
- pytest for API tests with mocked LLM calls, plus a small golden set of coaching conversations re-run when prompts change.
- Branch protection and auto-deploy on merge to main only after tests pass. Document the exact GCP setup steps in-repo; the agent should not deploy if it has no GCP access unless the owner has already granted that path.

## 5. UI and production hygiene
- The API needs a face: a minimal Streamlit, Gradio, or HTML/JS client is enough for a pilot; a Next.js UI is fine if it calls the same API and is containerizable.
- Health-check endpoint (app and database), graceful errors, request IDs in logs.
- Database backups and a rollback plan (Cloud Run revisions).
- Do not go live for real learners on a disposable filesystem.

## Launch checklist
- [ ] Local tests pass (pytest, mocked LLM, golden conversations, container run)
- [ ] `/healthz` (or equivalent) reports ready when the database is up
- [ ] Secrets only in Secret Manager or the runtime environment
- [ ] Budget alert on the GCP billing account and a cap on the LLM account
- [ ] Min instances 0, max instances capped
- [ ] Migrations run against Postgres, not a container-local SQLite file
- [ ] A one-shot migrate job runs only when the database is shared Postgres. Skip it when each instance has its own disk, and let the process migrate that disk on startup.
- [ ] Deploy docs list the exact project, APIs, WIF, and secrets the owner must create
