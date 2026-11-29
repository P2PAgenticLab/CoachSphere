# Role 6 — Stop

Stop the loop only when all of these are true:

- `docs/supervisor/features.md` has rows 1 through 100.
- Each row is a user-visible or operator-visible feature, not a doc-only change, a dependency bump, a rename, or a review fix.
- Each row names an ADR, at least one merged pull request, a passing review verdict, the tests added, a green Deploy Cloud Run run URL, and live-verified `yes`.
- Each row names the skills every role read.
- Retros exist for each pair (retro-01 covers features 1–2, retro-02 covers 3–4, through retro-50).

Until then, return to role 1.

If a deploy fails with an IAM error the agent cannot grant, stop and report the exact text, the ledger count, and the feature that is blocked. That is the only other stop.
