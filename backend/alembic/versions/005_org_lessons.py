"""Org-scoped imported lessons."""

from alembic import op
import sqlalchemy as sa

revision = "005_org_lessons"
down_revision = "004_lab_results"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "org_lessons",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("org_id", sa.String(36), sa.ForeignKey("organizations.id"), nullable=False),
        sa.Column("lesson_id", sa.String(80), nullable=False),
        sa.Column("title", sa.String(200), nullable=False),
        sa.Column("summary", sa.String(400), nullable=False),
        sa.Column("body", sa.Text(), nullable=False),
        sa.Column("quiz", sa.JSON(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
    )
    op.create_index("ix_org_lessons_org_id", "org_lessons", ["org_id"])
    op.create_index("uq_org_lessons_org_lesson", "org_lessons", ["org_id", "lesson_id"], unique=True)


def downgrade() -> None:
    op.drop_index("uq_org_lessons_org_lesson", table_name="org_lessons")
    op.drop_index("ix_org_lessons_org_id", table_name="org_lessons")
    op.drop_table("org_lessons")
