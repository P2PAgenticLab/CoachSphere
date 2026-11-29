"""A learner-owned progress note the coach can read."""

import sqlalchemy as sa
from alembic import op

revision = "013_coach_memory"
down_revision = "012_notifications"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "coach_memories",
        sa.Column("user_id", sa.String(length=36), sa.ForeignKey("users.id"), primary_key=True),
        sa.Column("summary", sa.Text(), nullable=False, server_default=""),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
    )


def downgrade() -> None:
    op.drop_table("coach_memories")
