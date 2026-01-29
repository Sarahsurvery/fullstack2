# app/core/database.py
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from sqlalchemy.orm import DeclarativeBase
from app.core.config import settings

# Async engine with asyncpg driver
engine = create_async_engine(
    settings.database_url,
    echo=False,
)

# Async session factory
AsyncSessionLocal = async_sessionmaker(
    engine,
    expire_on_commit=False,
    class_=AsyncSession
)

# Base class for models
class Base(DeclarativeBase):
    pass

# Dependency to use in FastAPI endpoints
async def get_async_session() -> AsyncSession:
    async with AsyncSessionLocal() as session:
        yield session
