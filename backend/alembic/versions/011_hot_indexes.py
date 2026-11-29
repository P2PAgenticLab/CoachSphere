"""Indexes for org learner lists and per-learner plan and quiz reads."""

from alembic import op

revision = "011_hot_indexes"
down_revision = "010_review_cards"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_index("ix_users_org_id", "users", ["org_id"])
    op.create_index("ix_quiz_results_user_taken", "quiz_results", ["user_id", "taken_on"])
    op.create_index("ix_learning_plans_user_active", "learning_plans", ["user_id", "active"])


def downgrade() -> None:
    op.drop_index("ix_learning_plans_user_active", table_name="learning_plans")
    op.drop_index("ix_quiz_results_user_taken", table_name="quiz_results")
    op.drop_index("ix_users_org_id", table_name="users")
