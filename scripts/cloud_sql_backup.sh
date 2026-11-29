#!/bin/sh
# Export or import a Cloud SQL database. Refuses to run until BACKUP_CONFIRM=yes.
set -eu

action="${1:-}"

cat <<'EOF'
Cloud SQL backup helper. This does not deploy CoachSphere.
Export: gcloud sql export sql INSTANCE gs://BUCKET/coachsphere.sql --database=DATABASE --project=PROJECT
Import: gcloud sql import sql INSTANCE gs://BUCKET/coachsphere.sql --database=DATABASE --project=PROJECT
EOF

if [ "${BACKUP_CONFIRM:-}" != "yes" ]; then
  echo "Set BACKUP_CONFIRM=yes to run export or import."
  exit 1
fi

if [ "$action" != "export" ] && [ "$action" != "import" ]; then
  echo "Use: cloud_sql_backup.sh export|import"
  exit 1
fi

: "${GCP_PROJECT_ID:?Set GCP_PROJECT_ID}"
: "${CLOUD_SQL_INSTANCE:?Set CLOUD_SQL_INSTANCE}"
: "${CLOUD_SQL_DATABASE:?Set CLOUD_SQL_DATABASE}"
: "${BACKUP_URI:?Set BACKUP_URI to a gs:// object}"

case "$BACKUP_URI" in
  gs://*) ;;
  *)
    echo "BACKUP_URI must start with gs://"
    exit 1
    ;;
esac

if [ "$action" = "export" ]; then
  gcloud sql export sql "$CLOUD_SQL_INSTANCE" "$BACKUP_URI" \
    --database="$CLOUD_SQL_DATABASE" \
    --project="$GCP_PROJECT_ID"
else
  gcloud sql import sql "$CLOUD_SQL_INSTANCE" "$BACKUP_URI" \
    --database="$CLOUD_SQL_DATABASE" \
    --project="$GCP_PROJECT_ID"
fi
