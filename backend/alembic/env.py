"""Alembic environment configuration."""

import ssl
from logging.config import fileConfig

from alembic import context
from sqlalchemy import create_engine, pool

import app.models  # noqa: F401
from app.config import MIGRATIONS_DATABASE_URL
from app.db import Base

config = context.config

if config.config_file_name is not None:
    fileConfig(config.config_file_name)

config.set_main_option("sqlalchemy.url", MIGRATIONS_DATABASE_URL.replace("%", "%%"))
target_metadata = Base.metadata


def _connect_args() -> dict:
    """Neon needs encryption. pg8000 takes an SSL context."""
    if MIGRATIONS_DATABASE_URL.startswith("postgresql"):
        return {"ssl_context": ssl.create_default_context()}
    return {}


def run_migrations_offline() -> None:
    """Run migrations without a live connection."""
    context.configure(
        url=MIGRATIONS_DATABASE_URL,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    """Run migrations against a live connection."""
    connectable = create_engine(
        MIGRATIONS_DATABASE_URL,
        poolclass=pool.NullPool,
        connect_args=_connect_args(),
    )

    with connectable.connect() as connection:
        context.configure(connection=connection, target_metadata=target_metadata)

        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
