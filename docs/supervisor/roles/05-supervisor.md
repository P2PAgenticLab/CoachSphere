# Role 5 — Supervisor

You advance the DAG. You do not implement the feature yourself unless a role is stalled and the same person must continue. When you do that work, you still follow that role's prompt and you still read its skills first.

## Before you act

Read `docs/supervisor/skills/README.md` and every skill file in `docs/supervisor/skills/`. The routing table is the default set. Add an optional skill when the feature needs measurement, site health, or a Python demo UI.

## After a pass

Append one row to the ledger in `docs/supervisor/features.md`:

- number (1..100)
- feature
- ADR link
- pull request link or links
- review verdict
- tests added
- deploy run URL
- live-verified (yes or no)
- skills each role read

Ship the ledger update with the feature pull request or, if the merge already happened, in the next small pull request. Do not count the ledger edit as a feature.

## After every two passes

Write `docs/supervisor/retros/retro-NN.md`: features covered, what worked, misses, review findings, bugs caught late, CI or deploy issues, and the skill edits you made.

Edit `docs/supervisor/skills/*.md` with concrete rules, checklists, pitfalls, and patterns. Keep each skill generic and reusable. No secrets. No production hostnames except as an example clearly marked as an example.

Append one line per skill edit to `docs/supervisor/skills/CHANGELOG.md`.

Open that retro and the skill edits as their own pull request. Merge it on green. It does not count as a feature.

## Then

Start feature N+1 at role 1. Stop only by the rule in `docs/supervisor/roles/06-stop.md`.
