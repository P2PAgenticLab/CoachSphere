# SQLite to Postgres

Local CoachSphere uses SQLite. Real learners on Cloud Run need Postgres. This copy runs after `alembic upgrade head` has created the empty Postgres schema. It does not create tables and it does not deploy.

Use a sync URL. `sqlite+aiosqlite://` is rewritten to `sqlite://`, and `postgresql+asyncpg://` is rewritten to `postgresql+psycopg://`.

Dry-run is the default. It prints a row count per table and writes nothing:

```bash
cd backend
python -m app.sqlite_migrate \
  --source sqlite:///./data/coachsphere.sqlite \
  --dest postgresql+psycopg://USER:PASSWORD@127.0.0.1:5432/coachsphere
```

The last line is `dry-run: no rows written`.

To copy, set `MIGRATE_CONFIRM=yes` and pass `--apply`. Without that variable the script refuses to write.

```bash
cd backend
MIGRATE_CONFIRM=yes python -m app.sqlite_migrate \
  --source sqlite:///./data/coachsphere.sqlite \
  --dest postgresql+psycopg://USER:PASSWORD@127.0.0.1:5432/coachsphere \
  --apply
```

`--verify` compares source and destination row counts and does not write. A difference exits non-zero. Tables are copied in foreign-key order. `alembic_version` is left to Alembic. A destination table that already has a different row count is not overwritten.
