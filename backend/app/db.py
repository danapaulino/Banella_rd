"""Database engine and session setup."""

import ssl
from collections.abc import Iterator

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from app.config import DATABASE_URL, IS_POSTGRES

if DATABASE_URL.startswith("sqlite"):
    connect_args: dict = {"check_same_thread": False}
    engine_kwargs: dict = {}
elif IS_POSTGRES:
    # Neon only accepts encrypted connections. pg8000 takes an SSL context.
    connect_args = {"ssl_context": ssl.create_default_context()}
    engine_kwargs = {"pool_recycle": 300}
else:
    connect_args = {}
    engine_kwargs = {}

engine = create_engine(
    DATABASE_URL,
    connect_args=connect_args,
    pool_pre_ping=True,
    **engine_kwargs,
)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)


class Base(DeclarativeBase):
    """Base class for SQLAlchemy models."""


def get_session() -> Iterator[Session]:
    """Yield a database session and close it when done."""
    session = SessionLocal()
    try:
        yield session
    finally:
        session.close()
