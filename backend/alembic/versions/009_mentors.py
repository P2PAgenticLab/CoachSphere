"""Org-scoped mentors, assignments, and comments."""

from alembic import op
import sqlalchemy as sa

revision = "009_mentors"
down_revision = "008_capstones"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("users", sa.Column("is_mentor", sa.Boolean(), nullable=False, server_default=sa.false()))
    op.create_table(
        "mentor_assignments",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("org_id", sa.String(36), sa.ForeignKey("organizations.id"), nullable=False),
        sa.Column("mentor_id", sa.String(36), sa.ForeignKey("users.id"), nullable=False),
        sa.Column("learner_id", sa.String(36), sa.ForeignKey("users.id"), nullable=False),
    )
    op.create_index("ix_mentor_assignments_mentor_id", "mentor_assignments", ["mentor_id"])
    op.create_table(
        "mentor_comments",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("org_id", sa.String(36), sa.ForeignKey("organizations.id"), nullable=False),
        sa.Column("mentor_id", sa.String(36), sa.ForeignKey("users.id"), nullable=False),
        sa.Column("learner_id", sa.String(36), sa.ForeignKey("users.id"), nullable=False),
        sa.Column("target", sa.String(20), nullable=False),
        sa.Column("body", sa.Text(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
    )
    op.create_index("ix_mentor_comments_learner_id", "mentor_comments", ["learner_id"])


def downgrade() -> None:
    op.drop_index("ix_mentor_comments_learner_id", table_name="mentor_comments")
    op.drop_table("mentor_comments")
    op.drop_index("ix_mentor_assignments_mentor_id", table_name="mentor_assignments")
    op.drop_table("mentor_assignments")
    op.drop_column("users", "is_mentor")
