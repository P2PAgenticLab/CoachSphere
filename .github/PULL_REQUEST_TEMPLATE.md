## Summary

<!-- What changed and why. -->

## Checklist

### Senior engineer

- [ ] The change is small enough to review, and names match the surrounding code
- [ ] Tests cover the new behavior and the suite that already covered this area still passes
- [ ] No known regression in signup, lessons, quizzes, certificates, or deploy

### Architect and principal

- [ ] Fits the current layers: FastAPI service, Next.js App Router, Cloud Run 12-factor config
- [ ] Secrets stay in Secret Manager or the environment. Nothing new is committed
- [ ] Cost stays at the idle floor: min instances 0, no new always-on service
- [ ] A design choice is written up in `docs/adr/`, or this change does not make one

### Agentic and learning app

- [ ] Coach tool contracts, evals, and injection guardrails were considered, or this change does not touch them
- [ ] Spacing, mastery thresholds, and adaptive review were considered, or this change does not touch them

### PhD / research

- [ ] Any learning or model technique cites the method or paper in an ADR, or this change does not add one
