import pytest

from app.security import require_runtime_secret


def test_development_keeps_the_default_secret():
    require_runtime_secret("development", "dev-only-change-me")


def test_staging_refuses_the_default_secret():
    with pytest.raises(RuntimeError, match="JWT_SECRET"):
        require_runtime_secret("staging", "dev-only-change-me")
    with pytest.raises(RuntimeError, match="JWT_SECRET"):
        require_runtime_secret("production", "")


def test_staging_accepts_a_unique_secret():
    require_runtime_secret("staging", "a-unique-staging-secret-value")
