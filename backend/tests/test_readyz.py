from pathlib import Path

from alembic.config import Config
from alembic.script import ScriptDirectory


def _head() -> str:
    backend = Path(__file__).resolve().parents[1]
    cfg = Config(str(backend / "alembic.ini"))
    cfg.set_main_option("script_location", str(backend / "alembic"))
    heads = ScriptDirectory.from_config(cfg).get_heads()
    assert len(heads) == 1
    return heads[0]


async def test_healthz_is_liveness_and_readyz_checks_the_database(client):
    health = await client.get("/healthz")
    assert health.status_code == 200
    assert health.json() == {"status": "ok"}
    ready = await client.get("/readyz")
    assert ready.status_code == 200, ready.text
    body = ready.json()
    assert body["status"] == "ready"
    assert body["database"] is True
    assert body["migrations"] == _head()
    assert body["storage"] == "ephemeral"
