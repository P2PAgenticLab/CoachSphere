"""Mentor-created live sessions for a cohort."""

import sqlalchemy as sa
from alembic import op

revision = "015_cohort_sessions"
down_revision = "014_coach_memory"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "cohort_sessions",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("org_id", sa.String(length=36), sa.ForeignKey("organizations.id"), nullable=False),
        sa.Column("cohort_id", sa.String(length=36), sa.ForeignKey("cohorts.id"), nullable=False),
        sa.Column("mentor_id", sa.String(length=36), sa.ForeignKey("users.id"), nullable=False),
        sa.Column("title", sa.String(length=200), nullable=False),
        sa.Column("starts_on", sa.Date(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
    )
    op.create_index("ix_cohort_sessions_org_id", "cohort_sessions", ["org_id"])
    op.create_index("ix_cohort_sessions_cohort_id", "cohort_sessions", ["cohort_id"])


def downgrade() -> None:
    op.drop_index("ix_cohort_sessions_cohort_id", table_name="cohort_sessions")
    op.drop_index("ix_cohort_sessions_org_id", table_name="cohort_sessions")
    op.drop_table("cohort_sessions")
