"""Optional seat limit on an organization. Null means unlimited."""

from alembic import op
import sqlalchemy as sa

revision = "006_org_seats"
down_revision = "005_org_lessons"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("organizations", sa.Column("seat_limit", sa.Integer(), nullable=True))


def downgrade() -> None:
    op.drop_column("organizations", "seat_limit")
