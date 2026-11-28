"""Organizations, cohorts, and invite links."""

from alembic import op
import sqlalchemy as sa

revision = "003_orgs"
down_revision = "002_llm_usage"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "organizations",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("slug", sa.String(80), nullable=False),
        sa.Column("name", sa.String(120), nullable=False),
    )
    op.create_index("ix_organizations_slug", "organizations", ["slug"], unique=True)
    op.create_table(
        "cohorts",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("org_id", sa.String(36), sa.ForeignKey("organizations.id"), nullable=False),
        sa.Column("name", sa.String(120), nullable=False),
    )
    op.create_index("ix_cohorts_org_id", "cohorts", ["org_id"])
    op.create_table(
        "invites",
        sa.Column("token", sa.String(80), primary_key=True),
        sa.Column("org_id", sa.String(36), sa.ForeignKey("organizations.id"), nullable=False),
        sa.Column("cohort_id", sa.String(36), sa.ForeignKey("cohorts.id"), nullable=False),
        sa.Column("make_admin", sa.Boolean, nullable=False, server_default=sa.false()),
    )
    op.add_column("users", sa.Column("org_id", sa.String(36), nullable=True))
    op.add_column("users", sa.Column("cohort_id", sa.String(36), nullable=True))
    op.execute(
        "INSERT INTO organizations (id, slug, name) VALUES ('org-p2p', 'p2p', 'P2P Softtek')"
    )
    op.execute(
        "INSERT INTO cohorts (id, org_id, name) VALUES ('cohort-p2p', 'org-p2p', 'P2P delivery')"
    )


def downgrade() -> None:
    op.drop_column("users", "cohort_id")
    op.drop_column("users", "org_id")
    op.drop_table("invites")
    op.drop_table("cohorts")
    op.drop_index("ix_organizations_slug", table_name="organizations")
    op.drop_table("organizations")
