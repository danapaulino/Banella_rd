"""Pydantic schemas.

Field names use snake_case in Python and camelCase in JSON, so the API
response matches the TypeScript types in the frontend.
"""

from datetime import date, datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field
from pydantic.alias_generators import to_camel

Category = Literal["Sourdough", "Sweet bakes", "Savory", "Pantry"]
Tint = Literal["sage", "wheat", "rye", "cocoa"]
OrderStatus = Literal["new", "confirmed", "ready", "completed", "cancelled"]


class ApiModel(BaseModel):
    """Base model that reads snake_case and speaks camelCase."""

    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
        from_attributes=True,
    )


# --- Products ---------------------------------------------------------------


class ProductOut(ApiModel):
    """A product as the frontend expects it."""

    id: str
    name: str
    category: Category
    description: str
    price: float
    available: bool
    featured: bool
    allergens: list[str]
    stock: int
    tint: Tint
    image: str = ""


class ProductCreate(ApiModel):
    """Payload to add a product."""

    name: str = Field(min_length=1, max_length=120)
    category: Category = "Sourdough"
    description: str = ""
    price: float = Field(default=0, ge=0)
    available: bool = True
    featured: bool = False
    allergens: list[str] = Field(default_factory=list)
    stock: int = Field(default=0, ge=0)
    tint: Tint = "sage"
    image: str = Field(default="", max_length=2_000_000)


class ProductUpdate(ApiModel):
    """Payload to change part of a product."""

    name: str | None = Field(default=None, min_length=1, max_length=120)
    category: Category | None = None
    description: str | None = None
    price: float | None = Field(default=None, ge=0)
    available: bool | None = None
    featured: bool | None = None
    allergens: list[str] | None = None
    stock: int | None = Field(default=None, ge=0)
    tint: Tint | None = None
    image: str | None = Field(default=None, max_length=2_000_000)


# --- Orders -----------------------------------------------------------------


class OrderItem(ApiModel):
    """One line of an order."""

    product_id: str
    name: str
    qty: int = Field(ge=1)
    price: float = Field(ge=0)


class OrderOut(ApiModel):
    """An order as the frontend expects it."""

    id: str
    code: str
    customer: str
    email: str
    phone: str
    items: list[OrderItem]
    notes: str
    pickup_date: date
    pickup_time: str
    status: OrderStatus
    total: float
    created_at: datetime


class OrderCreate(ApiModel):
    """Payload a customer sends at checkout."""

    customer: str = Field(min_length=1, max_length=120)
    email: str = Field(min_length=3, max_length=160)
    phone: str = ""
    items: list[OrderItem] = Field(min_length=1)
    notes: str = ""
    pickup_date: date
    pickup_time: str


class OrderUpdate(ApiModel):
    """Payload the owner uses to update an order."""

    customer: str | None = None
    email: str | None = None
    phone: str | None = None
    items: list[OrderItem] | None = None
    notes: str | None = None
    pickup_date: date | None = None
    pickup_time: str | None = None
    status: OrderStatus | None = None


# --- Inventory --------------------------------------------------------------


class InventoryOut(ApiModel):
    """An ingredient as the frontend expects it."""

    id: str
    name: str
    stock: float
    unit: str
    low_at: float


class InventoryCreate(ApiModel):
    """Payload to add an ingredient."""

    name: str = Field(min_length=1, max_length=120)
    stock: float = Field(default=0, ge=0)
    unit: str = "kg"
    low_at: float = Field(default=0, ge=0)


class InventoryUpdate(ApiModel):
    """Payload to change an ingredient."""

    name: str | None = Field(default=None, min_length=1, max_length=120)
    stock: float | None = Field(default=None, ge=0)
    unit: str | None = None
    low_at: float | None = Field(default=None, ge=0)


class InventoryAdjust(ApiModel):
    """Payload to add or remove stock."""

    delta: float


# --- Pickup slots -----------------------------------------------------------


class SlotOut(ApiModel):
    """A pickup window."""

    id: str
    day: date
    start: str
    end: str
    capacity: int
    booked: int
    closed: bool


class SlotUpdate(ApiModel):
    """Payload to change a pickup window."""

    capacity: int | None = Field(default=None, ge=0)
    booked: int | None = Field(default=None, ge=0)
    closed: bool | None = None


# --- Settings ---------------------------------------------------------------


class SettingsOut(ApiModel):
    """The shop settings."""

    business_name: str
    tagline: str
    phone: str
    email: str
    address: str
    ordering_open: bool
    notice: str
    pickup_note: str


class SettingsUpdate(ApiModel):
    """Payload to change the shop settings."""

    business_name: str | None = None
    tagline: str | None = None
    phone: str | None = None
    email: str | None = None
    address: str | None = None
    ordering_open: bool | None = None
    notice: str | None = None
    pickup_note: str | None = None


# --- Whole database ---------------------------------------------------------


class SnapshotOut(ApiModel):
    """Everything the frontend needs, in one response."""

    products: list[ProductOut]
    orders: list[OrderOut]
    inventory: list[InventoryOut]
    slots: list[SlotOut]
    settings: SettingsOut


# --- Auth -------------------------------------------------------------------


class LoginIn(ApiModel):
    """Login payload."""

    email: str
    password: str


class TokenOut(ApiModel):
    """Login response."""

    token: str
    email: str
