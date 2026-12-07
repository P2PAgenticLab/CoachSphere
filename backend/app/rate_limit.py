import time

from fastapi import HTTPException

_hits: dict[str, list[float]] = {}
RETRY_AFTER_SECONDS = "60"


def allow(key: str, limit: int, window_seconds: float = 60) -> bool:
    now = time.monotonic()
    recent = [stamp for stamp in _hits.get(key, []) if now - stamp < window_seconds]
    if len(recent) >= limit:
        _hits[key] = recent
        return False
    recent.append(now)
    _hits[key] = recent
    return True


def reset() -> None:
    _hits.clear()


def too_many(detail: str) -> HTTPException:
    return HTTPException(status_code=429, detail=detail, headers={"Retry-After": RETRY_AFTER_SECONDS})
