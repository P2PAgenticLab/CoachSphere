import pytest
from sqlalchemy import select

from app import db as database
from app.bootstrap import apply_bootstrap
from app.config import get_settings
from app.models import User
from tests.conftest import signup


@pytest.fixture(autouse=True)
def _clear_settings():
    get_settings.cache_clear()
    yield
    get_settings.cache_clear()


async def _demote_admins() -> list[str]:
    assert database._sessionmaker is not None
    async with database._sessionmaker() as session:
        users = list(await session.scalars(select(User).where(User.is_admin.is_(True))))
        previous = [user.id for user in users]
        for user in users:
            user.is_admin = False
        await session.commit()
    return previous


async def _restore_admins(previous: list[str]) -> None:
    assert database._sessionmaker is not None
    async with database._sessionmaker() as session:
        for user_id in previous:
            user = await session.get(User, user_id)
            if user is not None:
                user.is_admin = True
        await session.commit()


async def test_the_bootstrap_email_becomes_the_first_admin(client, monkeypatch):
    previous = await _demote_admins()
    try:
        monkeypatch.setenv("ADMIN_BOOTSTRAP_EMAIL", "boot-first@p2psofttek.com")
        get_settings.cache_clear()
        created = await signup(client, "boot-first@p2psofttek.com", name="First")
        assert created["user"]["isAdmin"] is True
        other = await signup(client, "boot-second@p2psofttek.com", name="Second")
        assert other["user"]["isAdmin"] is False
    finally:
        await _restore_admins(previous)


async def test_production_refuses_bootstrap_after_an_admin_exists(client, monkeypatch):
    previous = await _demote_admins()
    try:
        monkeypatch.setenv("ADMIN_BOOTSTRAP_EMAIL", "boot-prod@p2psofttek.com")
        get_settings.cache_clear()
        await signup(client, "boot-prod@p2psofttek.com", name="First")
        monkeypatch.setenv("ENV", "production")
        get_settings.cache_clear()
        assert database._sessionmaker is not None
        with pytest.raises(RuntimeError, match="ADMIN_BOOTSTRAP_EMAIL is refused"):
            async with database._sessionmaker() as session:
                await apply_bootstrap(session)
    finally:
        await _restore_admins(previous)


async def test_development_bootstrap_promotes_an_existing_user(client, monkeypatch):
    previous = await _demote_admins()
    try:
        created = await signup(client, "boot-later@p2psofttek.com", name="Later")
        assert created["user"]["isAdmin"] is False
        monkeypatch.setenv("ADMIN_BOOTSTRAP_EMAIL", "boot-later@p2psofttek.com")
        get_settings.cache_clear()
        assert database._sessionmaker is not None
        async with database._sessionmaker() as session:
            await apply_bootstrap(session)
        me = await client.get("/v1/me", headers={"Authorization": f"Bearer {created['token']}"})
        assert me.status_code == 200, me.text
        assert me.json()["isAdmin"] is True
    finally:
        await _restore_admins(previous)
