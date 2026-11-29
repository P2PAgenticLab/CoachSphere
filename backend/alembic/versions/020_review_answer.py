"""Store the correct answer on a review card."""

import sqlalchemy as sa
from alembic import op

revision = "020_review_answer"
down_revision = "019_auth_tokens"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("review_cards", sa.Column("answer", sa.Text(), nullable=False, server_default=""))


def downgrade() -> None:
    op.drop_column("review_cards", "answer")
