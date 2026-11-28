# Learner storage

CoachSphere stores learner accounts in a SQL database behind SQLAlchemy. Local and CI runs use SQLite:

```text
DATABASE_URL=sqlite+aiosqlite:///./data/coachsphere.sqlite
```

Alembic owns the schema. From `backend/`:

```bash
python -m alembic upgrade head
```

Switching to Postgres is a `DATABASE_URL` change, for example Cloud SQL or Neon:

```text
DATABASE_URL=postgresql+asyncpg://USER:PASSWORD@HOST:5432/coachsphere
```

Use the psycopg driver URL only for Alembic if you are not going through `app.db.sync_database_url`, which rewrites `postgresql+asyncpg://` to `postgresql+psycopg://` and `sqlite+aiosqlite://` to `sqlite://`.

## Cloud Run

Cloud Run's filesystem is ephemeral. A SQLite file written on the instance disappears when the instance shuts down, and it is not shared across instances. Before any real learner uses production, point `DATABASE_URL` at Cloud SQL for Postgres (or another managed Postgres) and run Alembic against that database. Do not rely on the container disk, and do not rely on a mounted volume unless you have explicitly chosen one and accepted that it is still a single-writer store.

Passwords are hashed with Argon2. Sessions are JWTs. The default `JWT_SECRET` is for local development only. Production must set `JWT_SECRET` from Secret Manager. `ADMIN_EMAILS` is a comma-separated list of addresses that become administrators at sign-up.
