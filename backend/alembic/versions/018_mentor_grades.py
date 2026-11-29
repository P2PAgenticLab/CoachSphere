"""Mentor rubric grades for capstones and interview answers."""

import sqlalchemy as sa
from alembic import op

revision = "018_mentor_grades"
down_revision = "017_lesson_review"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "mentor_grades",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("org_id", sa.String(length=36), nullable=False),
        sa.Column("mentor_id", sa.String(length=36), nullable=False),
        sa.Column("learner_id", sa.String(length=36), nullable=False),
        sa.Column("target", sa.String(length=20), nullable=False),
        sa.Column("target_id", sa.String(length=80), nullable=False),
        sa.Column("situation", sa.Text(), nullable=False),
        sa.Column("task", sa.Text(), nullable=False),
        sa.Column("action", sa.Text(), nullable=False),
        sa.Column("result", sa.Text(), nullable=False),
        sa.Column("comment", sa.Text(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
    )
    op.create_index("ix_mentor_grades_learner_id", "mentor_grades", ["learner_id"])


def downgrade() -> None:
    op.drop_index("ix_mentor_grades_learner_id", table_name="mentor_grades")
    op.drop_table("mentor_grades")
