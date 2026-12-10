"""Routes for products, inventory, pickup slots, settings, and resetting data."""

from typing import Annotated
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, Response, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.crud import get_settings
from app.db import get_session
from app.models import InventoryItem, PickupSlot, Product, Settings
from app.schemas import (
    InventoryAdjust,
    InventoryCreate,
    InventoryOut,
    InventoryUpdate,
    ProductCreate,
    ProductOut,
    ProductUpdate,
    SettingsOut,
    SettingsUpdate,
    SlotOut,
    SlotUpdate,
)
from app.security import require_admin
from app.seed import seed

SessionDep = Annotated[Session, Depends(get_session)]
AdminDep = Annotated[str, Depends(require_admin)]

router = APIRouter(prefix="/api", tags=["bakery"])


def _missing(what: str) -> HTTPException:
    return HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"{what} not found")


# --- Products ---------------------------------------------------------------


@router.get("/products", response_model=list[ProductOut])
def list_products(db: SessionDep) -> list[Product]:
    """Return every product, in menu order."""
    return list(db.scalars(select(Product).order_by(Product.sort_order, Product.name)))


@router.get("/products/{product_id}", response_model=ProductOut)
def get_product(product_id: str, db: SessionDep) -> Product:
    """Return one product."""
    product = db.get(Product, product_id)
    if product is None:
        raise _missing("Product")
    return product


@router.post("/products", response_model=ProductOut, status_code=status.HTTP_201_CREATED)
def create_product(payload: ProductCreate, db: SessionDep, _admin: AdminDep) -> Product:
    """Add a product. Owner only."""
    lowest = db.scalars(select(Product.sort_order).order_by(Product.sort_order)).first()
    product = Product(
        **payload.model_dump(),
        id=f"p-{uuid4().hex[:8]}",
        sort_order=(lowest - 1) if lowest is not None else 0,
    )
    db.add(product)
    db.commit()
    db.refresh(product)
    return product


@router.patch("/products/{product_id}", response_model=ProductOut)
def update_product(
    product_id: str, payload: ProductUpdate, db: SessionDep, _admin: AdminDep
) -> Product:
    """Change part of a product. Owner only."""
    product = db.get(Product, product_id)
    if product is None:
        raise _missing("Product")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(product, field, value)
    db.commit()
    db.refresh(product)
    return product


@router.delete("/products/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_product(product_id: str, db: SessionDep, _admin: AdminDep) -> Response:
    """Remove a product. Owner only."""
    product = db.get(Product, product_id)
    if product is None:
        raise _missing("Product")
    db.delete(product)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


# --- Inventory --------------------------------------------------------------


@router.get("/inventory", response_model=list[InventoryOut])
def list_inventory(db: SessionDep) -> list[InventoryItem]:
    """Return every ingredient."""
    return list(db.scalars(select(InventoryItem).order_by(InventoryItem.name)))


@router.post("/inventory", response_model=InventoryOut, status_code=status.HTTP_201_CREATED)
def create_inventory(
    payload: InventoryCreate, db: SessionDep, _admin: AdminDep
) -> InventoryItem:
    """Add an ingredient. Owner only."""
    item = InventoryItem(**payload.model_dump(), id=f"i-{uuid4().hex[:8]}")
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.patch("/inventory/{item_id}", response_model=InventoryOut)
def update_inventory(
    item_id: str, payload: InventoryUpdate, db: SessionDep, _admin: AdminDep
) -> InventoryItem:
    """Change part of an ingredient. Owner only."""
    item = db.get(InventoryItem, item_id)
    if item is None:
        raise _missing("Ingredient")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(item, field, value)
    db.commit()
    db.refresh(item)
    return item


@router.post("/inventory/{item_id}/adjust", response_model=InventoryOut)
def adjust_inventory(
    item_id: str, payload: InventoryAdjust, db: SessionDep, _admin: AdminDep
) -> InventoryItem:
    """Add or remove stock for an ingredient. Owner only."""
    item = db.get(InventoryItem, item_id)
    if item is None:
        raise _missing("Ingredient")
    item.stock = max(0.0, round(item.stock + payload.delta, 2))
    db.commit()
    db.refresh(item)
    return item


@router.delete("/inventory/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_inventory(item_id: str, db: SessionDep, _admin: AdminDep) -> Response:
    """Remove an ingredient. Owner only."""
    item = db.get(InventoryItem, item_id)
    if item is None:
        raise _missing("Ingredient")
    db.delete(item)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


# --- Pickup slots -----------------------------------------------------------


@router.get("/slots", response_model=list[SlotOut])
def list_slots(db: SessionDep) -> list[PickupSlot]:
    """Return the pickup windows for the coming days."""
    return list(db.scalars(select(PickupSlot).order_by(PickupSlot.day, PickupSlot.start)))


@router.patch("/slots/{slot_id}", response_model=SlotOut)
def update_slot(slot_id: str, payload: SlotUpdate, db: SessionDep, _admin: AdminDep) -> PickupSlot:
    """Change a pickup window. Owner only."""
    slot = db.get(PickupSlot, slot_id)
    if slot is None:
        raise _missing("Pickup window")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(slot, field, value)
    db.commit()
    db.refresh(slot)
    return slot


# --- Settings ---------------------------------------------------------------


@router.get("/settings", response_model=SettingsOut)
def read_settings(db: SessionDep) -> Settings:
    """Return the shop settings."""
    return get_settings(db)


@router.patch("/settings", response_model=SettingsOut)
def update_settings(payload: SettingsUpdate, db: SessionDep, _admin: AdminDep) -> Settings:
    """Change the shop settings. Owner only."""
    settings_row = get_settings(db)
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(settings_row, field, value)
    db.commit()
    db.refresh(settings_row)
    return settings_row


# --- Reset ------------------------------------------------------------------


@router.post("/admin/reset")
def reset_data(db: SessionDep, _admin: AdminDep) -> dict[str, int]:
    """Put the demo data back. Owner only."""
    return seed(db)
