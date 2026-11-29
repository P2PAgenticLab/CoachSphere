from pathlib import Path

from sqlalchemy import create_engine, text

from app.models import Base
from app.security import hash_password
from app.sqlite_migrate import copy_database, verify_counts


def _prepare(path: Path) -> None:
    engine = create_engine(f"sqlite:///{path}")
    Base.metadata.create_all(engine)
    engine.dispose()


def test_dry_run_writes_nothing_and_apply_matches_counts(tmp_path: Path):
    source = tmp_path / "source.sqlite"
    dest = tmp_path / "dest.sqlite"
    _prepare(source)
    _prepare(dest)
    engine = create_engine(f"sqlite:///{source}")
    with engine.begin() as conn:
        conn.execute(
            text("INSERT INTO organizations (id, slug, name) VALUES ('org-1', 'p2p', 'P2P')")
        )
        conn.execute(
            text(
                "INSERT INTO users (id, email, password_hash, display_name, is_admin, org_id, leaderboard_opt_in, is_mentor) "
                "VALUES ('user-1', 'learner@p2psofttek.com', :password, 'Learner', 0, 'org-1', 0, 0)"
            ),
            {"password": hash_password("super-secret")},
        )
    engine.dispose()

    preview = copy_database(f"sqlite:///{source}", f"sqlite:///{dest}", dry_run=True)
    assert preview["dryRun"] is True
    assert preview["verified"] is False
    users = next(row for row in preview["tables"] if row["table"] == "users")
    assert users["source"] == 1
    assert users["copied"] == 0
    dest_engine = create_engine(f"sqlite:///{dest}")
    with dest_engine.connect() as conn:
        assert conn.execute(text("SELECT COUNT(*) FROM users")).scalar_one() == 0
    dest_engine.dispose()

    applied = copy_database(f"sqlite:///{source}", f"sqlite:///{dest}", dry_run=False)
    assert applied["verified"] is True
    check = verify_counts(f"sqlite:///{source}", f"sqlite:///{dest}")
    assert check["ok"] is True
    assert next(row for row in check["tables"] if row["table"] == "organizations")["dest"] == 1

    again = copy_database(f"sqlite:///{source}", f"sqlite:///{dest}", dry_run=False)
    assert again["verified"] is True
    with create_engine(f"sqlite:///{dest}").connect() as conn:
        assert conn.execute(text("SELECT COUNT(*) FROM users")).scalar_one() == 1
