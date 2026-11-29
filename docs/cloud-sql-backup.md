# Cloud SQL backup and restore

This is the documented command for a Cloud SQL export and import. It does not deploy CoachSphere and it does not run unless you set `BACKUP_CONFIRM=yes`.

The script is `scripts/cloud_sql_backup.sh`. It runs `gcloud sql export sql` for a backup and `gcloud sql import sql` for a restore.

```bash
# Show the commands and stop.
scripts/cloud_sql_backup.sh

# Export the staging database to a bucket you already own.
BACKUP_CONFIRM=yes \
  GCP_PROJECT_ID=your-project \
  CLOUD_SQL_INSTANCE=coachsphere-staging \
  CLOUD_SQL_DATABASE=coachsphere \
  BACKUP_URI=gs://your-bucket/coachsphere-staging.sql \
  scripts/cloud_sql_backup.sh export

# Restore that file into an instance. This overwrites the named database.
BACKUP_CONFIRM=yes \
  GCP_PROJECT_ID=your-project \
  CLOUD_SQL_INSTANCE=coachsphere-staging \
  CLOUD_SQL_DATABASE=coachsphere \
  BACKUP_URI=gs://your-bucket/coachsphere-staging.sql \
  scripts/cloud_sql_backup.sh import
```

Take a backup before a migration on production. Restore into staging first and run the API tests against that database before you point production at a restored file.
