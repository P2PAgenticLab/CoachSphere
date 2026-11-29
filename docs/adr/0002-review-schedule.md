# ADR 0002: Review cards use a two-box interval

Status: accepted.

## Context

A missed quiz question becomes a review card. The learner grades it "again" or "good". The code has to pick the next gap without a paid model and without a per-learner memory horizon.

## Decision

`next_interval_days` in `backend/app/review_schedule.py` returns 1 day for "again" and doubles the current interval for "good".

This is a two-box Leitner schedule (Leitner, S. (1972). *So lernt man lernen*. Herder). It is not SM-2. The spacing effect, that separated reviews beat massed practice for later recall, is summarized by Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., and Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin, 132*(3), 354–380. That review shows useful gaps depend on how long the learner must remember. CoachSphere does not estimate that horizon, so it does not pretend to implement the quantitative result. Doubling is the rule a learner can check, and the unit test locks it.

## Consequences

A later change to SM-2, or to a fixed one-day loop, has to update this ADR and `test_review_schedule.py`.
