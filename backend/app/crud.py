"""Data helpers shared by the routers."""

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Order, Settings


def get_settings(db: Session) -> Settings:
    """Return the settings row, creating it with defaults when missing."""
    row = db.get(Settings, 1)
    if row is None:
        row = Settings(id=1)
        db.add(row)
        db.commit()
        db.refresh(row)
    return row


def next_order_code(db: Session) -> str:
    """Return the next order code, for example ``BAN-1008``."""
    codes = db.scalars(select(Order.code)).all()
    numbers = []
    for code in codes:
        _, _, number = code.partition("-")
        if number.isdigit():
            numbers.append(int(number))
    return f"BAN-{max(numbers) + 1 if numbers else 1001}"


def round_money(value: float) -> float:
    """Round to two decimals, the way a shop price is shown."""
    return round(value + 1e-9, 2)


__all__ = ["get_settings", "next_order_code", "round_money"]
