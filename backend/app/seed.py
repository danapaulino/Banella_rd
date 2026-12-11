"""Seed the database with the demo bakery data.

Run it with:

    uv --directory backend run python -m app.seed

The script reads ``.env.local`` (written by ``neon deploy``) when
``DATABASE_URL`` is not already set.
"""

import os
import sys
from datetime import UTC, date, datetime, timedelta
from pathlib import Path
from urllib.parse import urlparse

BASE_DIR = Path(__file__).resolve().parent.parent
ENV_FILE = BASE_DIR.parent / ".env.local"


def load_env_file(path: Path = ENV_FILE) -> None:
    """Copy KEY=value pairs into the environment without overriding real values."""
    if not path.exists():
        return
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


def seed(session) -> dict[str, int]:
    """Delete the demo rows and insert a fresh set. Returns row counts."""
    from app.models import InventoryItem, Order, PickupSlot, Product, Settings

    for model in (Order, Product, InventoryItem, PickupSlot, Settings):
        session.query(model).delete()

    products = [
        {
            "id": "p-country",
            "name": "Country Sourdough",
            "category": "Sourdough",
            "description": (
                "Slow-fermented for 24 hours. Crackly crust, open crumb, and a gentle tang."
            ),
            "price": 540.0,
            "available": True,
            "featured": True,
            "allergens": ["Gluten"],
            "stock": 18,
            "tint": "sage",
        },
        {
            "id": "p-rye",
            "name": "Seeded Rye",
            "category": "Sourdough",
            "description": "Dense rye with sunflower, flax, and sesame seeds.",
            "price": 630.0,
            "available": True,
            "featured": True,
            "allergens": ["Gluten", "Sesame"],
            "stock": 9,
            "tint": "rye",
        },
        {
            "id": "p-olive",
            "name": "Olive & Rosemary",
            "category": "Sourdough",
            "description": "Kalamata olives, fresh rosemary, and a little olive oil.",
            "price": 660.0,
            "available": True,
            "featured": False,
            "allergens": ["Gluten"],
            "stock": 6,
            "tint": "sage",
        },
        {
            "id": "p-honey-oat",
            "name": "Honey Oat Loaf",
            "category": "Sourdough",
            "description": "Toasted oats and wildflower honey in a soft, golden loaf.",
            "price": 510.0,
            "available": True,
            "featured": False,
            "allergens": ["Gluten"],
            "stock": 7,
            "tint": "wheat",
        },
        {
            "id": "p-cinnamon",
            "name": "Cinnamon Swirl",
            "category": "Sweet bakes",
            "description": "Soft enriched dough, cinnamon sugar, and a vanilla glaze.",
            "price": 450.0,
            "available": True,
            "featured": False,
            "allergens": ["Gluten", "Dairy", "Egg"],
            "stock": 12,
            "tint": "cocoa",
        },
        {
            "id": "p-cardamom",
            "name": "Cardamom Buns",
            "category": "Sweet bakes",
            "description": "Scandinavian-style knots with freshly crushed cardamom.",
            "price": 330.0,
            "available": True,
            "featured": True,
            "allergens": ["Gluten", "Dairy", "Egg"],
            "stock": 20,
            "tint": "wheat",
        },
        {
            "id": "p-babka",
            "name": "Chocolate Babka",
            "category": "Sweet bakes",
            "description": "Marbled dark chocolate folded through brown-butter dough.",
            "price": 720.0,
            "available": False,
            "featured": False,
            "allergens": ["Gluten", "Dairy", "Egg"],
            "stock": 0,
            "tint": "cocoa",
        },
        {
            "id": "p-lemon",
            "name": "Lemon Poppy Seed Cake",
            "category": "Sweet bakes",
            "description": "A dense loaf cake with lemon syrup and a crackly glaze.",
            "price": 390.0,
            "available": True,
            "featured": False,
            "allergens": ["Gluten", "Dairy", "Egg"],
            "stock": 5,
            "tint": "wheat",
        },
        {
            "id": "p-focaccia",
            "name": "Rosemary Focaccia",
            "category": "Savory",
            "description": "Dimpled, olive-oil-rich, and finished with flaky sea salt.",
            "price": 480.0,
            "available": True,
            "featured": False,
            "allergens": ["Gluten"],
            "stock": 10,
            "tint": "sage",
        },
        {
            "id": "p-tomato",
            "name": "Tomato & Herb Focaccia",
            "category": "Savory",
            "description": "Slow-roasted tomatoes, oregano, and olive oil.",
            "price": 540.0,
            "available": True,
            "featured": False,
            "allergens": ["Gluten"],
            "stock": 4,
            "tint": "cocoa",
        },
        {
            "id": "p-butter",
            "name": "Cultured Butter",
            "category": "Pantry",
            "description": "Hand-churned and lightly salted. Lovely on warm bread.",
            "price": 360.0,
            "available": True,
            "featured": False,
            "allergens": ["Dairy"],
            "stock": 8,
            "tint": "wheat",
        },
        {
            "id": "p-preserve",
            "name": "Fig & Walnut Preserve",
            "category": "Pantry",
            "description": "Small-batch preserve with less sugar and toasted walnuts.",
            "price": 570.0,
            "available": True,
            "featured": False,
            "allergens": ["Nuts"],
            "stock": 6,
            "tint": "cocoa",
        },
    ]

    session.add_all(
        [
            Product(**row, sort_order=index)
            for index, row in enumerate(products)
        ]
    )

    today = date.today()
    now = datetime.now(UTC)

    orders = [
        {
            "id": "o-1001",
            "code": "BAN-1001",
            "customer": "Maya Ellis",
            "email": "maya.ellis@example.com",
            "phone": "+1 (555) 201-8842",
            "items": [
                {"productId": "p-country", "name": "Country Sourdough", "qty": 2, "price": 540}
            ],
            "notes": "Please slice one loaf.",
            "pickup_date": today,
            "pickup_time": "09:00",
            "status": "ready",
            "total": 1080.0,
        },
        {
            "id": "o-1002",
            "code": "BAN-1002",
            "customer": "Tomás Rivera",
            "email": "tomas.rivera@example.com",
            "phone": "+1 (555) 338-1290",
            "items": [
                {"productId": "p-rye", "name": "Seeded Rye", "qty": 1, "price": 630},
                {"productId": "p-butter", "name": "Cultured Butter", "qty": 1, "price": 360},
            ],
            "notes": "",
            "pickup_date": today,
            "pickup_time": "16:00",
            "status": "confirmed",
            "total": 990.0,
        },
        {
            "id": "o-1003",
            "code": "BAN-1003",
            "customer": "Priya Shah",
            "email": "priya.shah@example.com",
            "phone": "+1 (555) 774-5511",
            "items": [
                {"productId": "p-cardamom", "name": "Cardamom Buns", "qty": 4, "price": 330}
            ],
            "notes": "One box, please.",
            "pickup_date": today + timedelta(days=1),
            "pickup_time": "09:00",
            "status": "new",
            "total": 1320.0,
        },
        {
            "id": "o-1004",
            "code": "BAN-1004",
            "customer": "Noah Bennett",
            "email": "noah.bennett@example.com",
            "phone": "+1 (555) 620-4418",
            "items": [
                {"productId": "p-olive", "name": "Olive & Rosemary", "qty": 1, "price": 660},
                {"productId": "p-focaccia", "name": "Rosemary Focaccia", "qty": 1, "price": 480},
            ],
            "notes": "",
            "pickup_date": today + timedelta(days=1),
            "pickup_time": "16:00",
            "status": "new",
            "total": 1140.0,
        },
        {
            "id": "o-1005",
            "code": "BAN-1005",
            "customer": "Ava Nguyen",
            "email": "ava.nguyen@example.com",
            "phone": "+1 (555) 918-2203",
            "items": [
                {"productId": "p-babka", "name": "Chocolate Babka", "qty": 1, "price": 720},
                {"productId": "p-cinnamon", "name": "Cinnamon Swirl", "qty": 2, "price": 450},
            ],
            "notes": "Gift box if possible.",
            "pickup_date": today + timedelta(days=2),
            "pickup_time": "09:00",
            "status": "completed",
            "total": 1620.0,
        },
        {
            "id": "o-1006",
            "code": "BAN-1006",
            "customer": "Lena Fischer",
            "email": "lena.fischer@example.com",
            "phone": "+1 (555) 447-6620",
            "items": [
                {"productId": "p-honey-oat", "name": "Honey Oat Loaf", "qty": 2, "price": 510}
            ],
            "notes": "",
            "pickup_date": today - timedelta(days=1),
            "pickup_time": "09:00",
            "status": "completed",
            "total": 1020.0,
        },
        {
            "id": "o-1007",
            "code": "BAN-1007",
            "customer": "Sam Okafor",
            "email": "sam.okafor@example.com",
            "phone": "+1 (555) 302-7791",
            "items": [
                {"productId": "p-tomato", "name": "Tomato & Herb Focaccia", "qty": 1, "price": 540},
                {
                    "productId": "p-preserve",
                    "name": "Fig & Walnut Preserve",
                    "qty": 1,
                    "price": 570,
                },
            ],
            "notes": "Leave at the door if I am late.",
            "pickup_date": today + timedelta(days=3),
            "pickup_time": "16:00",
            "status": "confirmed",
            "total": 1110.0,
        },
    ]

    session.add_all([Order(**row, created_at=now) for row in orders])

    slot_times = [("09:00", "11:00"), ("16:00", "18:00")]
    slots = []
    for index in range(7):
        slot_day = today + timedelta(days=index)
        is_sunday = slot_day.weekday() == 6
        for slot_index, (start, end) in enumerate(slot_times):
            slots.append(
                PickupSlot(
                    id=f"s-{index}-{start}",
                    day=slot_day,
                    start=start,
                    end=end,
                    capacity=8,
                    booked=0 if is_sunday else (index * 2 + slot_index * 3) % 7,
                    closed=is_sunday,
                )
            )

    session.add_all(slots)

    inventory = [
        {"id": "i-flour", "name": "Bread flour", "stock": 12, "unit": "kg", "low_at": 5},
        {
            "id": "i-wholewheat",
            "name": "Whole wheat flour",
            "stock": 4,
            "unit": "kg",
            "low_at": 3,
        },
        {"id": "i-rye", "name": "Rye flour", "stock": 2, "unit": "kg", "low_at": 2},
        {"id": "i-salt", "name": "Sea salt", "stock": 1.5, "unit": "kg", "low_at": 0.5},
        {"id": "i-butter", "name": "Cultured butter", "stock": 1.2, "unit": "kg", "low_at": 1},
        {"id": "i-honey", "name": "Wildflower honey", "stock": 0.8, "unit": "kg", "low_at": 0.5},
        {"id": "i-choc", "name": "Dark chocolate", "stock": 1.5, "unit": "kg", "low_at": 1},
        {"id": "i-cardamom", "name": "Cardamom", "stock": 0.2, "unit": "kg", "low_at": 0.3},
    ]

    session.add_all([InventoryItem(**row) for row in inventory])

    session.add(
        Settings(
            id=1,
            business_name="BANELLA",
            tagline="Sourdough bread and more",
            phone="+1 (555) 014-2280",
            email="hello@banella.example",
            address="48 Mill Lane, Willow Creek",
            ordering_open=True,
            notice="Fresh bakes are released every Friday at 8:00.",
            pickup_note="Pickup from the bakery door. Ring the brass bell.",
        )
    )

    session.commit()
    return {
        "products": len(products),
        "orders": len(orders),
        "slots": len(slots),
        "inventory": len(inventory),
        "settings": 1,
    }


def _describe(url: str) -> str:
    """Return a safe label for a database URL, without the password."""
    if url.startswith("sqlite"):
        return url.rsplit("/", 1)[-1]
    parts = urlparse(url)
    return f"{parts.hostname}/{parts.path.lstrip('/')}"


def main(argv: list[str] | None = None) -> int:
    """Seed the database named by DATABASE_URL.

    Pass ``--local`` to keep the local SQLite development database.
    """
    args = sys.argv[1:] if argv is None else argv
    if "--local" not in args:
        load_env_file()

    from app.config import DATABASE_URL
    from app.db import SessionLocal, engine
    from app.models import Base

    Base.metadata.create_all(engine)

    with SessionLocal() as session:
        counts = seed(session)

    print(f"Seeded {counts} into {_describe(DATABASE_URL)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
