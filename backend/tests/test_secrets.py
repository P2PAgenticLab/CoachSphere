from pathlib import Path

from app.secret_scan import scan_text, scan_tree


def test_scanner_flags_a_key_and_the_repo_is_clean():
    assert scan_text("AKIA" + "IOSFODNN7EXAMPLE")
    assert scan_text("super-secret") == []
    assert scan_text("JWT_SECRET=e2e-secret") == []
    root = Path(__file__).resolve().parents[2]
    assert scan_tree(root) == []
