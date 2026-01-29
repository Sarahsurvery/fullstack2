# app/core/config.py
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    better_auth_secret: str
    better_auth_url: str
    database_url: str

    model_config = SettingsConfigDict(
        env_file=".env",
        env_ignore_empty=True,
        case_sensitive=False
    )

settings = Settings()

print("✅ ENV LOADED:", settings.dict())  # optional, verify env loaded
