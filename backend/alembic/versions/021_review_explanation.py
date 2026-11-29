"""Store the explanation shown after a review answer."""

import sqlalchemy as sa
from alembic import op

revision = "021_review_explanation"
down_revision = "020_review_answer"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("review_cards", sa.Column("explanation", sa.Text(), nullable=False, server_default=""))


def downgrade() -> None:
    op.drop_column("review_cards", "explanation")
