# Staging and production

CoachSphere uses the same process in both places. The environment variables decide which one it is. Do not deploy from this document. It only names the settings.

| Setting | Staging | Production |
| --- | --- | --- |
| `ENV` | `staging` | `production` |
| `DATABASE_URL` | A Cloud SQL URL for the staging instance, `postgresql+asyncpg://` | A Cloud SQL URL for the production instance |
| `JWT_SECRET` | A long random secret, different from production | A different long random secret |
| `ADMIN_EMAILS` | The staging operators | The production operators |
| `CORS_ORIGINS` | The staging web origin | The production web origin |
| `SEED_DEMO` | Leave unset | Leave unset. `ENV=production` refuses a demo seed |
| `SMTP_HOST` | Empty, unless you are checking mail | The real SMTP host, or empty to keep mail in the app |
| LLM keys | Empty keeps demo mode | Set only when live coaching is intended |

SQLite remains the local default when `DATABASE_URL` is unset. Staging and production both use Postgres. A laptop must not point `DATABASE_URL` at the production instance.

Secrets stay in Secret Manager. The names used by the Cloud Run notes are `DATABASE_URL` and `JWT_SECRET`.
