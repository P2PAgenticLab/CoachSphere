from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    env: str = "development"
    port: int = 8080
    login_rate_limit: int = 20
    signup_rate_limit: int = 40
    chat_rate_limit: int = 30
    quiz_rate_limit: int = 60
    database_url: str = "sqlite+aiosqlite:///./data/coachsphere.sqlite"
    db_pool_size: int = 2
    db_max_overflow: int = 0
    jwt_secret: str = "dev-only-change-me"
    admin_emails: str = ""
    admin_bootstrap_email: str = ""
    content_root: str = ""
    allow_dev_auth: bool = False
    firebase_project_id: str = ""
    cors_origins: str = "http://localhost:3000,http://127.0.0.1:3000"
    rate_limit_per_minute: int = 30
    token_limit_per_day: int = 40000
    llm_provider: str = ""
    llm_model: str = "openai/gpt-5.4-mini"
    ai_gateway_api_key: str = ""
    openai_api_key: str = ""
    anthropic_api_key: str = ""
    gemini_api_key: str = ""
    linkedin_client_id: str = ""
    linkedin_client_secret: str = ""
    linkedin_redirect_uri: str = "http://127.0.0.1:3000/login"
    google_oidc_client_id: str = ""
    google_oidc_client_secret: str = ""
    microsoft_oidc_client_id: str = ""
    microsoft_oidc_client_secret: str = ""
    microsoft_oidc_tenant: str = "common"
    sso_domain_orgs: str = ""
    smtp_host: str = ""
    smtp_port: int = 587
    smtp_username: str = ""
    smtp_password: str = ""
    smtp_from: str = ""
    auth_link_rate_limit: int = 20

    @property
    def cors_origin_list(self) -> list[str]:
        return [item.strip() for item in self.cors_origins.split(",") if item.strip()]

    @property
    def sync_database_url(self) -> str:
        from app.db import sync_database_url

        return sync_database_url(self.database_url)

    @property
    def demo_mode(self) -> bool:
        provider = self.llm_provider.strip().lower()
        if provider in {"demo", "mock"}:
            return True
        if provider == "gateway":
            return not self.ai_gateway_api_key
        if provider == "openai":
            return not self.openai_api_key
        if provider == "anthropic":
            return not self.anthropic_api_key
        if provider == "gemini":
            return not self.gemini_api_key
        return not (
            self.ai_gateway_api_key or self.openai_api_key or self.anthropic_api_key or self.gemini_api_key
        )

    @property
    def admin_email_set(self) -> set[str]:
        return {item.strip().lower() for item in self.admin_emails.split(",") if item.strip()}

    def content_path(self) -> Path:
        if self.content_root:
            return Path(self.content_root)
        here = Path(__file__).resolve()
        for parent in here.parents:
            candidate = parent / "content" / "tracks.json"
            if candidate.exists():
                return candidate.parent
        raise RuntimeError("CONTENT_ROOT is not set and content/tracks.json was not found")


@lru_cache
def get_settings() -> Settings:
    return Settings()
