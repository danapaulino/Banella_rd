"""Application settings read from environment variables."""

import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

SQLITE_URL = f"sqlite:///{(BASE_DIR / 'dev.db').as_posix()}"


def _normalize(url: str) -> str:
    """Make a Neon Postgres URL usable with the pg8000 driver."""
    if url.startswith("postgres://"):
        return url.replace("postgres://", "postgresql+pg8000://", 1)
    if url.startswith("postgresql://"):
        return url.replace("postgresql://", "postgresql+pg8000://", 1)
    return url


DATABASE_URL = _normalize(os.getenv("DATABASE_URL", SQLITE_URL))
MIGRATIONS_DATABASE_URL = _normalize(os.getenv("DATABASE_URL_UNPOOLED", SQLITE_URL))
