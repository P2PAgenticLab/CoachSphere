"""Review status for imported organization lessons."""

import sqlalchemy as sa
from alembic import op

revision = "017_lesson_review"
down_revision = "016_audit_log"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column(
        "org_lessons",
        sa.Column("review_status", sa.String(length=20), nullable=False, server_default="published"),
    )


def downgrade() -> None:
    op.drop_column("org_lessons", "review_status")
