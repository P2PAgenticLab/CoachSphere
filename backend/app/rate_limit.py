import time

_hits: dict[str, list[float]] = {}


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
