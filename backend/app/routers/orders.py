"""Routes for customer orders."""

from typing import Annotated
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, Query, Response, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.crud import next_order_code, round_money
from app.db import get_session
from app.models import Order, PickupSlot, Product
from app.schemas import OrderCreate, OrderOut, OrderStatus, OrderUpdate
from app.security import require_admin

SessionDep = Annotated[Session, Depends(get_session)]
AdminDep = Annotated[str, Depends(require_admin)]

router = APIRouter(prefix="/api/orders", tags=["orders"])


def _missing() -> HTTPException:
    return HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Order not found")


@router.get("", response_model=list[OrderOut])
def list_orders(
    db: SessionDep,
    order_status: Annotated[OrderStatus | None, Query(alias="status")] = None,
    limit: Annotated[int, Query(ge=1, le=200)] = 100,
) -> list[Order]:
    """Return recent orders, newest first."""
    query = select(Order).order_by(Order.created_at.desc()).limit(limit)
    if order_status is not None:
        query = query.where(Order.status == order_status)
    return list(db.scalars(query))


@router.get("/{order_id}", response_model=OrderOut)
def get_order(order_id: str, db: SessionDep) -> Order:
    """Return one order."""
    order = db.get(Order, order_id)
    if order is None:
        raise _missing()
    return order


@router.post("", response_model=OrderOut, status_code=status.HTTP_201_CREATED)
def create_order(payload: OrderCreate, db: SessionDep) -> Order:
    """Place an order. Prices come from the database, not the browser."""
    lines: list[dict] = []
    products: list[tuple[Product, int]] = []

    for item in payload.items:
        product = db.get(Product, item.product_id)
        if product is None:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Unknown product: {item.product_id}",
            )
        if not product.available or product.stock < item.qty:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=f"{product.name} is sold out or low on stock",
            )
        products.append((product, item.qty))
        lines.append(
            {
                "productId": product.id,
                "name": product.name,
                "qty": item.qty,
                "price": product.price,
            }
        )

    for product, qty in products:
        product.stock = max(0, product.stock - qty)

    slot = db.scalars(
        select(PickupSlot).where(
            PickupSlot.day == payload.pickup_date,
            PickupSlot.start == payload.pickup_time,
        )
    ).first()
    if slot is not None and not slot.closed:
        slot.booked = min(slot.capacity, slot.booked + 1)

    total = round_money(sum(line["price"] * line["qty"] for line in lines))
    order = Order(
        **payload.model_dump(exclude={"items"}),
        items=lines,
        total=total,
        status="new",
        code=next_order_code(db),
        id=f"o-{uuid4().hex[:8]}",
    )
    db.add(order)
    db.commit()
    db.refresh(order)
    return order


@router.patch("/{order_id}", response_model=OrderOut)
def update_order(order_id: str, payload: OrderUpdate, db: SessionDep, _admin: AdminDep) -> Order:
    """Change an order. Owner only."""
    order = db.get(Order, order_id)
    if order is None:
        raise _missing()

    changes = payload.model_dump(exclude_unset=True)
    items = changes.pop("items", None)
    for field, value in changes.items():
        setattr(order, field, value)

    if items is not None:
        order.items = items
        order.total = round_money(sum(item["price"] * item["qty"] for item in items))

    db.commit()
    db.refresh(order)
    return order


@router.delete("/{order_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_order(order_id: str, db: SessionDep, _admin: AdminDep) -> Response:
    """Remove an order. Owner only."""
    order = db.get(Order, order_id)
    if order is None:
        raise _missing()
    db.delete(order)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
