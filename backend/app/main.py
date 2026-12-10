"""FastAPI application entry point."""

import os
from typing import Annotated

from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.crud import get_settings
from app.db import get_session
from app.models import InventoryItem, Order, PickupSlot, Product
from app.routers import auth, bakery, orders
from app.schemas import SnapshotOut

app = FastAPI(title="BANELLA API", version="0.2.0")

_origins = os.getenv("CORS_ORIGINS", "http://localhost:5173")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in _origins.split(",") if origin.strip()],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(bakery.router)
app.include_router(orders.router)

SessionDep = Annotated[Session, Depends(get_session)]


@app.get("/api/health")
def health() -> dict[str, str]:
    """Return a simple liveness response."""
    return {"status": "ok"}


@app.get("/api/db", response_model=SnapshotOut)
def snapshot(db: SessionDep) -> SnapshotOut:
    """Return everything the frontend needs in one request."""
    return SnapshotOut(
        products=list(db.scalars(select(Product).order_by(Product.sort_order, Product.name))),
        orders=list(db.scalars(select(Order).order_by(Order.created_at.desc()).limit(200))),
        inventory=list(db.scalars(select(InventoryItem).order_by(InventoryItem.name))),
        slots=list(db.scalars(select(PickupSlot).order_by(PickupSlot.day, PickupSlot.start))),
        settings=get_settings(db),
    )
