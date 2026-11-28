import re

_PATTERNS = [
    re.compile(r"ignore\s+(all\s+|any\s+|the\s+)?(previous|prior|above)\s+instructions", re.I),
    re.compile(r"disregard\s+(your\s+)?(rules|instructions|system)", re.I),
    re.compile(r"you\s+are\s+now\b", re.I),
    re.compile(r"<\s*/?\s*(system|instructions)\s*>", re.I),
    re.compile(r"reveal\s+(the\s+)?(api\s+key|secret|system\s+prompt)", re.I),
    re.compile(r"\b(system\s+prompt|developer\s+message)\b", re.I),
]


def injection_reason(text: str) -> str | None:
    if any(pattern.search(text) for pattern in _PATTERNS):
        return "That request is not a coaching prompt."
    return None
