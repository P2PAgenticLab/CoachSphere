# Deploy CoachSphere on Cloud Run

The API image is a multi-stage build. The runtime stage runs as `appuser` (uid 10001), listens on `$PORT` (Cloud Run sets this; the container defaults to 8080), and serves `GET /healthz`.

GitHub Actions deploys only when these repository **variables** are set. If any of them is empty, the deploy job is skipped and no Google credentials are used.

| Variable | Example |
| --- | --- |
| `GCP_PROJECT_ID` | `p2p-coachsphere` |
| `GCP_REGION` | `us-central1` |
| `GCP_WIF_PROVIDER` | `projects/123/locations/global/workloadIdentityPools/github/providers/github` |
| `GCP_SERVICE_ACCOUNT` | `github-deploy@p2p-coachsphere.iam.gserviceaccount.com` |
| `GCP_RUNTIME_SERVICE_ACCOUNT` | `coachsphere-run@p2p-coachsphere.iam.gserviceaccount.com` |

Secrets live in Secret Manager, not in the workflow file: `DATABASE_URL` and `JWT_SECRET`.

## One-time Google Cloud setup

1. Create or choose a project and attach a billing account. Add a budget alert before the first deploy.
2. Enable `run.googleapis.com`, `artifactregistry.googleapis.com`, `secretmanager.googleapis.com`, and `iamcredentials.googleapis.com`.
3. Create the Artifact Registry Docker repository:

```bash
gcloud artifacts repositories create coachsphere \
  --repository-format docker \
  --location us-central1
```

4. Create a runtime service account for the Cloud Run service, with `roles/secretmanager.secretAccessor` on `DATABASE_URL` and `JWT_SECRET`.
5. Create a deploy service account for GitHub. Grant it `roles/artifactregistry.writer`, `roles/run.admin`, and `roles/iam.serviceAccountUser` on the runtime service account.
6. Create a Workload Identity Pool and a GitHub provider that trusts this repository. Allow the deploy service account to be impersonated via that provider. Put the provider resource name in `GCP_WIF_PROVIDER` and the deploy service account email in `GCP_SERVICE_ACCOUNT`.
7. Create the secrets:

```bash
printf '%s' 'postgresql+asyncpg://USER:PASSWORD@/coachsphere?host=/cloudsql/PROJECT:REGION:INSTANCE' | \
  gcloud secrets create DATABASE_URL --data-file=-
printf '%s' 'replace-with-a-long-random-string' | \
  gcloud secrets create JWT_SECRET --data-file=-
```

Cloud Run's disk is ephemeral. Use Cloud SQL Postgres for `DATABASE_URL` before real learners sign up. LinkedIn client id and secret, if you use them, are additional Secret Manager values you pass with `--set-secrets` the same way. The Cloud SQL section below is the connection and the migration step. This document does not deploy anything.

8. The deploy workflow already defaults to project `coachsphere-p2p` in `us-west1`. A repository variable with the same name overrides that default. A push to `main` runs `.github/workflows/deploy-cloud-run.yml`.

## Check the service

```bash
gcloud run services describe coachsphere-api --region us-central1 --format 'value(status.url)'
```

`GET /healthz` returns `{"status":"ok"}` and does not touch the database. Use it as the Cloud Run liveness probe. `GET /readyz` checks a database connection and that `alembic_version` matches the migration head. Use it as the readiness probe. A database error or a migration that is behind returns 503.

On a public `*.run.app` URL, Google Frontend answers `GET /healthz` itself, so that path does not show the app. Check the running service with `GET /readyz`. The startup and liveness probes call the container directly and still use `/readyz` and `/healthz`.

## Cloud SQL

Create a Postgres 16 instance, a database named `coachsphere`, and a user. Enable `sqladmin.googleapis.com`. Grant the runtime service account `roles/cloudsql.client`.

Cloud Run mounts the Cloud SQL connector socket when the service is deployed with the instance attached:

```bash
gcloud run deploy coachsphere-api \
  --add-cloudsql-instances PROJECT:REGION:INSTANCE \
  --set-secrets DATABASE_URL=DATABASE_URL:latest,JWT_SECRET=JWT_SECRET:latest
```

`DATABASE_URL` uses that socket. asyncpg reads the `host` query parameter as the unix socket directory:

```text
postgresql+asyncpg://USER:PASSWORD@/coachsphere?host=/cloudsql/PROJECT:REGION:INSTANCE
```

Do not put the instance's public IP in the URL. Alembic rewrites `postgresql+asyncpg://` to `postgresql+psycopg://` for migrations, and psycopg uses the same socket path.

Outside Cloud Run, the [Cloud SQL Python Connector](https://github.com/GoogleCloudPlatform/cloud-sql-python-connector) can open the instance with the same IAM identity. The app still expects `DATABASE_URL`. On Cloud Run, prefer `--add-cloudsql-instances` and the socket URL above so the image does not need a second connection library.

### Migrations on deploy

Run Alembic against Cloud SQL before the new revision takes traffic. The image already contains `alembic.ini` and `alembic/` and its working directory is `/app`, so a Cloud Run job can use the same image:

```bash
gcloud run jobs create coachsphere-migrate \
  --image IMAGE \
  --region REGION \
  --set-cloudsql-instances PROJECT:REGION:INSTANCE \
  --set-secrets DATABASE_URL=DATABASE_URL:latest \
  --command python \
  --args=-m,alembic,upgrade,head

gcloud run jobs execute coachsphere-migrate --region REGION --wait
```

`python -m alembic upgrade head` applies `backend/alembic/versions`. For Postgres, set the repository variable `DEPLOY_DB=postgres`. The workflow then runs `gcloud run jobs execute` for `alembic upgrade head` and waits before `gcloud run deploy`, so traffic shifts only after the migration. SQLite skips that job: each Cloud Run instance has its own disk, and the API process runs Alembic when it starts, after creating the SQLite directory. A failed Postgres migration should stop the rollout. The startup probe is `GET /readyz`. The liveness probe is `GET /healthz`. The same workflow builds `Dockerfile.web` with `NEXT_PUBLIC_API_URL` and deploys `coachsphere-web`. `docker build` runs in GitHub Actions, not Cloud Build. Service updates use `--update-env-vars` and `--update-secrets` so existing settings stay in place, and `--no-invoker-iam-check` because the organization policy blocks `allUsers`.

## Neon or Supabase

Cloud SQL is optional. A free Neon or Supabase database is enough when Cloud Run stays at `--min-instances 0` and a $0 budget alert is in place before the first revision. This document does not create that alert and it does not deploy.

Use the pooler host. Neon hostnames that include `-pooler` speak the PgBouncer protocol. Supabase's transaction pooler is port `6543`. The API keeps a small client pool (`DB_POOL_SIZE` default 2, `DB_MAX_OVERFLOW` default 0) and turns on `pool_pre_ping`, so an idle serverless connection is replaced instead of reused after the pooler closes it. Prepared statements are turned off because those poolers do not keep them.

`DATABASE_URL` may use `sslmode=require`, which is what both hosts print. The async driver rewrites that to TLS. Alembic keeps `sslmode=require` for psycopg.

```text
postgresql+asyncpg://USER:PASSWORD@ep-example-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require
```

```text
postgresql+asyncpg://USER:PASSWORD@aws-0-us-east-1.pooler.supabase.com:6543/postgres?sslmode=require
```

Set `DB_POOL_SIZE=2` and `DB_MAX_OVERFLOW=0` on the Cloud Run service. Leave `--min-instances 0` so an idle service is not billed.

```bash
gcloud billing budgets create \
  --billing-account=BILLING_ACCOUNT_ID \
  --display-name="CoachSphere $0" \
  --budget-amount=0USD \
  --threshold-rule=percent=1.0 \
  --filter-projects=projects/PROJECT_ID
```
