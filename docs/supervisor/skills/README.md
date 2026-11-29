# Supervisor skill library

These files are the builder skills the CoachSphere supervisor DAG must hand to each role. The cloud agent cannot load the shared skill library, so the skills live in this folder.

## How to use

1. The Supervisor picks the next feature and, from the routing table below, names the skills each role must use for that feature.
2. Each role **reads the listed skill files in this folder before acting**.
3. After the feature is designed, built, reviewed, and verified, the Supervisor records the feature in `docs/supervisor/features.md` and **names which skills each role invoked**.
4. Doc-only changes, version bumps, and small review fixes do not count toward the 100-feature stop rule.

## Routing table

| Role | Required skills (read before acting) |
| --- | --- |
| 1. Solution Architect | `principal-application-architect`, `agentic-app-architect`, `agentic-learning-app-builder`, `llm-api-cloud-run-production` |
| 2. Senior Designer | `ai-research-phd-level`, `agentic-learning-app-builder`, `nextjs-react-architect`, `python-fastapi-api-builder`, `principal-web-compliance-accessibility` |
| 3. Implementer | `senior-software-engineer`, `python-fastapi-api-builder`, `nextjs-react-architect`, `llm-api-cloud-run-production` |
| 4. Reviewer / Tester | `senior-software-engineer`, `principal-application-architect`, `principal-web-compliance-accessibility`, `ai-research-phd-level` |
| 5. Supervisor | All skills in this folder. Chooses the required set per feature (the rows above are the default; add a skill when the feature needs it). |

File path for each skill: `docs/supervisor/skills/<skill-name>.md`.

## Optional skills

These are in the library and the Supervisor may assign them when a feature needs them:

- `principal-web-analytics-cro` — measurement, conversion tracking, and CRO.
- `website-maintainer` — uptime, broken links, SEO, and routine site health.

## Rules

- The Supervisor must name which skills each role invoked for each feature in `docs/supervisor/features.md`.
- Each role must read the listed skill files before acting.
- Keep skills generic and reusable. No secrets, credentials, or personal account details in these files.
- After every two features are merged, deployed, and verified live, the Supervisor runs a retro and may update skill files (that change ships as its own PR and does not count as a feature).

## Provenance

Copied verbatim from the shared skill library (full `SKILL.md`, including frontmatter):

- `principal-web-compliance-accessibility`
- `principal-web-analytics-cro`
- `website-maintainer`

The following skills are listed in the shared-library catalog, but their `SKILL.md` files were missing on the box when this folder was created (`Skill` tool: catalog entry present, file not synced). Their bodies were reconstructed from the 2026-11-28 skill-creation conversation (coverage summaries and the Cloud Run launch checklist) plus the catalog descriptions. Replace them with the verbatim library bodies if those files are recovered:

- `agentic-app-architect`
- `agentic-learning-app-builder`
- `ai-research-phd-level`
- `principal-application-architect`
- `senior-software-engineer`
- `python-fastapi-api-builder`
- `nextjs-react-architect`
- `llm-api-cloud-run-production`
- `gradio-streamlit-ai-apps`

`aws-serverless-apprunner-architect` is also in the shared catalog (the earlier AWS App Runner / Lambda skill). It is not copied here because CoachSphere’s production target is Google Cloud Run; use `llm-api-cloud-run-production` instead.
