"""Add a photo to each product

Revision ID: 0002_product_image
Revises: 0001_initial
Create Date: 2026-12-10
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "0002_product_image"
down_revision: str | None = "0001_initial"
branch_labels: Sequence[str] | None = None
depends_on: Sequence[str] | None = None


def upgrade() -> None:
    """Add the image column. Existing products keep an empty photo."""
    op.add_column(
        "products",
        sa.Column("image", sa.Text(), nullable=False, server_default=""),
    )


def downgrade() -> None:
    """Remove the image column."""
    op.drop_column("products", "image")
