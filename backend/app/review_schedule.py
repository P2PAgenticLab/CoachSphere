"""Two-box review interval.

Failure returns the card to a 1-day gap. Success doubles the gap. This is a
Leitner box, not SM-2. See docs/adr/0002-review-schedule.md.
"""


def next_interval_days(interval_days: int, *, remembered: bool) -> int:
    if not remembered:
        return 1
    return max(1, interval_days) * 2
