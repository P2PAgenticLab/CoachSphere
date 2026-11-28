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

Cloud Run's disk is ephemeral. Use Cloud SQL Postgres for `DATABASE_URL` before real learners sign up. LinkedIn client id and secret, if you use them, are additional Secret Manager values you pass with `--set-secrets` the same way.

8. Set the repository variables listed above. The next push to `main` runs `.github/workflows/deploy-cloud-run.yml`. Until those variables exist, that workflow's deploy job stays skipped.

## Check the service

```bash
gcloud run services describe coachsphere-api --region us-central1 --format 'value(status.url)'
```

`GET /healthz` returns `{"status":"ok"}`.
