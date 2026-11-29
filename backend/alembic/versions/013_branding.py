"""Optional white-label fields on an organization. P2P stays the issuer."""

import sqlalchemy as sa
from alembic import op

revision = "013_branding"
down_revision = "012_notifications"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("organizations", sa.Column("brand_name", sa.String(length=120), nullable=True))
    op.add_column("organizations", sa.Column("logo_url", sa.String(length=400), nullable=True))
    op.add_column("organizations", sa.Column("brand_color", sa.String(length=7), nullable=True))


def downgrade() -> None:
    op.drop_column("organizations", "brand_color")
    op.drop_column("organizations", "logo_url")
    op.drop_column("organizations", "brand_name")
