"""Application settings read from environment variables."""

import os
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

BASE_DIR = Path(__file__).resolve().parent.parent

SQLITE_URL = f"sqlite:///{(BASE_DIR / 'dev.db').as_posix()}"


def _normalize(url: str) -> str:
    """Make a Neon Postgres URL usable with the pg8000 driver.

    Neon writes URLs like ``postgresql://user:pass@host/db?sslmode=require``.
    The query flags are for libpq, so they are removed here. Encryption is
    switched on in ``app.db`` instead.
    """
    if url.startswith(("postgres://", "postgresql://")):
        parts = urlsplit(url)
        return urlunsplit(("postgresql+pg8000", parts.netloc, parts.path, "", ""))
    return url


DATABASE_URL = _normalize(os.getenv("DATABASE_URL", SQLITE_URL))
MIGRATIONS_DATABASE_URL = _normalize(os.getenv("DATABASE_URL_UNPOOLED", DATABASE_URL))

IS_POSTGRES = DATABASE_URL.startswith("postgresql")
