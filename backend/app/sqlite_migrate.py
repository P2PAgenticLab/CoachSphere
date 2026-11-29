"""Copy learner data from SQLite into Postgres, with a dry run and a row-count check.

The destination must already have the schema (`alembic upgrade head`). The script
does not create tables and does not deploy anything.
"""

from __future__ import annotations

import argparse
import os
import sys
from typing import Any

from sqlalchemy import MetaData, create_engine, func, select
from sqlalchemy.engine import Engine


def sync_url(url: str) -> str:
    return (
        url.replace("sqlite+aiosqlite://", "sqlite://")
        .replace("postgresql+asyncpg://", "postgresql+psycopg://")
    )


def _engine(url: str) -> Engine:
    return create_engine(sync_url(url))


def _counts(engine: Engine) -> dict[str, int]:
    meta = MetaData()
    meta.reflect(bind=engine)
    found: dict[str, int] = {}
    with engine.connect() as conn:
        for table in meta.sorted_tables:
            if table.name == "alembic_version":
                continue
            found[table.name] = int(conn.execute(select(func.count()).select_from(table)).scalar_one())
    return found


def copy_database(source_url: str, dest_url: str, *, dry_run: bool = True) -> dict[str, Any]:
    source = _engine(source_url)
    dest = _engine(dest_url)
    source_meta = MetaData()
    source_meta.reflect(bind=source)
    dest_meta = MetaData()
    dest_meta.reflect(bind=dest)
    tables = []
    try:
        with source.connect() as src, dest.connect() as dst:
            for table in source_meta.sorted_tables:
                if table.name == "alembic_version":
                    continue
                source_count = int(src.execute(select(func.count()).select_from(table)).scalar_one())
                if table.name not in dest_meta.tables:
                    tables.append({"table": table.name, "source": source_count, "dest": None, "copied": 0, "note": "missing on destination"})
                    continue
                dest_table = dest_meta.tables[table.name]
                dest_count = int(dst.execute(select(func.count()).select_from(dest_table)).scalar_one())
                copied = 0
                note = "dry-run" if dry_run else "already loaded"
                if not dry_run and dest_count == 0 and source_count:
                    rows = [dict(row) for row in src.execute(select(table)).mappings()]
                    if rows:
                        dst.execute(dest_table.insert(), rows)
                        dst.commit()
                        copied = len(rows)
                    dest_count = int(dst.execute(select(func.count()).select_from(dest_table)).scalar_one())
                    note = "copied"
                elif not dry_run and dest_count not in (0, source_count):
                    note = "destination is not empty"
                tables.append({"table": table.name, "source": source_count, "dest": dest_count, "copied": copied, "note": note})
    finally:
        source.dispose()
        dest.dispose()
    matched = [row for row in tables if row["dest"] is not None]
    return {
        "dryRun": dry_run,
        "tables": tables,
        "verified": bool(matched) and all(row["source"] == row["dest"] for row in matched) and not dry_run,
        "planned": all(row["dest"] is not None for row in tables),
    }


def verify_counts(source_url: str, dest_url: str) -> dict[str, Any]:
    source = _counts(_engine(source_url))
    dest = _counts(_engine(dest_url))
    names = sorted(set(source) | set(dest))
    rows = [{"table": name, "source": source.get(name), "dest": dest.get(name)} for name in names]
    return {"ok": all(item["source"] == item["dest"] for item in rows), "tables": rows}


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Copy SQLite learner data into Postgres.")
    parser.add_argument("--source", required=True)
    parser.add_argument("--dest", required=True)
    parser.add_argument("--apply", action="store_true", help="Write rows. Requires MIGRATE_CONFIRM=yes.")
    parser.add_argument("--verify", action="store_true", help="Compare row counts and do not write.")
    args = parser.parse_args(argv)
    if args.verify:
        report = verify_counts(args.source, args.dest)
        for row in report["tables"]:
            print(f"{row['table']}: source {row['source']} dest {row['dest']}")
        print("verified" if report["ok"] else "row counts differ")
        return 0 if report["ok"] else 1
    dry_run = not args.apply
    if args.apply and os.environ.get("MIGRATE_CONFIRM") != "yes":
        print("Refusing to write. Set MIGRATE_CONFIRM=yes or run with the default dry-run.", file=sys.stderr)
        return 2
    report = copy_database(args.source, args.dest, dry_run=dry_run)
    for row in report["tables"]:
        print(f"{row['table']}: source {row['source']} dest {row['dest']} copied {row['copied']} ({row['note']})")
    if dry_run:
        print("dry-run: no rows written")
        return 0
    print("verified" if report["verified"] else "row counts differ")
    return 0 if report["verified"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
