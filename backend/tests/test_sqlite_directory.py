from app.db import ensure_sqlite_parent


def test_alembic_can_create_a_missing_sqlite_directory(tmp_path, monkeypatch):
    monkeypatch.chdir(tmp_path)
    ensure_sqlite_parent("sqlite:///./data/coachsphere.sqlite")
    assert (tmp_path / "data").is_dir()
    memory = tmp_path / "memory-dir"
    ensure_sqlite_parent("sqlite:///:memory:")
    assert not memory.exists()
