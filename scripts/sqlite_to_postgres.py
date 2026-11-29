"""CLI wrapper. Prefer `python -m app.sqlite_migrate` from the backend directory."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "backend"))

from app.sqlite_migrate import main

if __name__ == "__main__":
    raise SystemExit(main())
