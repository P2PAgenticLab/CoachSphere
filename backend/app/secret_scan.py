"""Fail if the tree contains a credential shape. Test passwords are not credentials."""

from __future__ import annotations

import re
import sys
from pathlib import Path

PATTERNS = [
    re.compile(r"AKIA[0-9A-Z]{16}"),
    re.compile(r"-----BEGIN (?:RSA |OPENSSH )?PRIVATE KEY-----"),
    re.compile(r"sk-(?:live|proj)-[A-Za-z0-9]{20,}"),
    re.compile(r"ghp_[A-Za-z0-9]{20,}"),
    re.compile(r"xox[baprs]-[A-Za-z0-9-]{10,}"),
]
SKIP = {".git", "node_modules", ".venv", "venv", "__pycache__", ".next", "data"}


def scan_text(text: str) -> list[str]:
    return [pattern.pattern for pattern in PATTERNS if pattern.search(text)]


def scan_tree(root: Path) -> list[str]:
    findings = []
    for path in root.rglob("*"):
        if any(part in SKIP for part in path.parts):
            continue
        if not path.is_file() or path.stat().st_size > 1_000_000:
            continue
        try:
            text = path.read_text(encoding="utf-8")
        except (UnicodeDecodeError, OSError):
            continue
        if scan_text(text):
            findings.append(str(path.relative_to(root)))
    return findings


def main() -> int:
    root = Path(__file__).resolve().parents[2]
    findings = scan_tree(root)
    if findings:
        print("Possible secrets:\n" + "\n".join(findings))
        return 1
    print("No credential shapes found.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
