"""Opt-in flag for the cohort leaderboard."""

from alembic import op
import sqlalchemy as sa

revision = "007_leaderboard"
down_revision = "006_org_seats"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column(
        "users",
        sa.Column("leaderboard_opt_in", sa.Boolean(), nullable=False, server_default=sa.false()),
    )


def downgrade() -> None:
    op.drop_column("users", "leaderboard_opt_in")
