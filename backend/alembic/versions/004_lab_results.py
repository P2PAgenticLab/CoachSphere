"""Browser lab results. The API stores the score and does not run the learner's code."""

from alembic import op
import sqlalchemy as sa

revision = "004_lab_results"
down_revision = "003_orgs"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "lab_results",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("user_id", sa.String(36), sa.ForeignKey("users.id"), nullable=False),
        sa.Column("subject_id", sa.String(80), nullable=False),
        sa.Column("lesson_id", sa.String(80), nullable=False),
        sa.Column("lab_id", sa.String(80), nullable=False),
        sa.Column("passed", sa.Integer(), nullable=False),
        sa.Column("total", sa.Integer(), nullable=False),
        sa.Column("score", sa.Float(), nullable=False),
        sa.Column("taken_on", sa.Date(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
    )
    op.create_index("ix_lab_results_user_id", "lab_results", ["user_id"])


def downgrade() -> None:
    op.drop_index("ix_lab_results_user_id", table_name="lab_results")
    op.drop_table("lab_results")
