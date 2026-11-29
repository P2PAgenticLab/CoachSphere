"""Capstone submissions."""

from alembic import op
import sqlalchemy as sa

revision = "008_capstones"
down_revision = "007_leaderboard"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "capstones",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("user_id", sa.String(36), sa.ForeignKey("users.id"), nullable=False),
        sa.Column("track", sa.String(40), nullable=False),
        sa.Column("submission", sa.Text(), nullable=False),
        sa.Column("score", sa.Float(), nullable=False),
        sa.Column("passed", sa.Boolean(), nullable=False),
        sa.Column("review", sa.Text(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
    )
    op.create_index("ix_capstones_user_id", "capstones", ["user_id"])


def downgrade() -> None:
    op.drop_index("ix_capstones_user_id", table_name="capstones")
    op.drop_table("capstones")
