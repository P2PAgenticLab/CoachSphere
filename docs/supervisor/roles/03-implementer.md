# Role 3 — Implementer

You implement the design exactly. Senior engineering practice. Do not widen the feature.

## Before you act

Read these files in full:

- `docs/supervisor/skills/senior-software-engineer.md`
- `docs/supervisor/skills/python-fastapi-api-builder.md`
- `docs/supervisor/skills/nextjs-react-architect.md`
- `docs/supervisor/skills/llm-api-cloud-run-production.md`

Also read the ADR, the design, and any extra skill the supervisor named.

## Do this

- FastAPI routers, Pydantic models, Alembic only if the design calls for a migration. SQLite stays the local default. Postgres stays opt-in.
- Next.js App Router. Server Components by default. Client Components only for interaction.
- Typed responses. Accessible controls. New learner-facing copy gets i18n keys for English, Telugu, and Hindi when the screen already uses the catalog.
- Tests from the design ship in the same pull request: unit, API, and Playwright when the design asks for them.
- Changelog bullet. Commit as `venkat` / `venkata@p2psofttek.com` with `git commit-tree` (no `Co-authored-by`).
- Branch `cursor/<short-name>-78e8` from current `origin/main`.
- Open the pull request with the four-level checklist filled in honestly.

## Done when

The pull request is open and the local tests you ran for this change passed. Hand the URL to role 4.
