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
            "name": "Pan de masa madre rústico",
            "category": "Sourdough",
            "description": (
                "Fermentado despacio durante 24 horas. Corteza crujiente, miga abierta "
                "y un toque ácido suave."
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
            "name": "Centeno con semillas",
            "category": "Sourdough",
            "description": "Centeno denso con semillas de girasol, lino y sésamo.",
            "price": 630.0,
            "available": True,
            "featured": True,
            "allergens": ["Gluten", "Sésamo"],
            "stock": 9,
            "tint": "rye",
        },
        {
            "id": "p-olive",
            "name": "Oliva y romero",
            "category": "Sourdough",
            "description": "Aceitunas kalamata, romero fresco y un poco de aceite de oliva.",
            "price": 660.0,
            "available": True,
            "featured": False,
            "allergens": ["Gluten"],
            "stock": 6,
            "tint": "sage",
        },
        {
            "id": "p-honey-oat",
            "name": "Pan de avena y miel",
            "category": "Sourdough",
            "description": "Avena tostada y miel de flores silvestres en un pan suave y dorado.",
            "price": 510.0,
            "available": True,
            "featured": False,
            "allergens": ["Gluten"],
            "stock": 7,
            "tint": "wheat",
        },
        {
            "id": "p-cinnamon",
            "name": "Rollo de canela",
            "category": "Sweet bakes",
            "description": "Masa enriquecida suave, azúcar con canela y glaseado de vainilla.",
            "price": 450.0,
            "available": True,
            "featured": False,
            "allergens": ["Gluten", "Lácteos", "Huevo"],
            "stock": 12,
            "tint": "cocoa",
        },
        {
            "id": "p-cardamom",
            "name": "Bollos de cardamomo",
            "category": "Sweet bakes",
            "description": "Nudos de estilo escandinavo con cardamomo recién molido.",
            "price": 330.0,
            "available": True,
            "featured": True,
            "allergens": ["Gluten", "Lácteos", "Huevo"],
            "stock": 20,
            "tint": "wheat",
        },
        {
            "id": "p-babka",
            "name": "Babka de chocolate",
            "category": "Sweet bakes",
            "description": "Chocolate negro marmolado entre masa de mantequilla morena.",
            "price": 720.0,
            "available": False,
            "featured": False,
            "allergens": ["Gluten", "Lácteos", "Huevo"],
            "stock": 0,
            "tint": "cocoa",
        },
        {
            "id": "p-lemon",
            "name": "Bizcocho de limón y amapola",
            "category": "Sweet bakes",
            "description": "Un bizcocho denso con sirope de limón y glaseado crujiente.",
            "price": 390.0,
            "available": True,
            "featured": False,
            "allergens": ["Gluten", "Lácteos", "Huevo"],
            "stock": 5,
            "tint": "wheat",
        },
        {
            "id": "p-focaccia",
            "name": "Focaccia de romero",
            "category": "Savory",
            "description": "Huecos, mucho aceite de oliva y sal marina en escamas.",
            "price": 480.0,
            "available": True,
            "featured": False,
            "allergens": ["Gluten"],
            "stock": 10,
            "tint": "sage",
        },
        {
            "id": "p-tomato",
            "name": "Focaccia de tomate y hierbas",
            "category": "Savory",
            "description": "Tomates asados lentamente, orégano y aceite de oliva.",
            "price": 540.0,
            "available": True,
            "featured": False,
            "allergens": ["Gluten"],
            "stock": 4,
            "tint": "cocoa",
        },
        {
            "id": "p-butter",
            "name": "Mantequilla cultivada",
            "category": "Pantry",
            "description": "Batida a mano y ligeramente salada. Deliciosa sobre pan caliente.",
            "price": 360.0,
            "available": True,
            "featured": False,
            "allergens": ["Lácteos"],
            "stock": 8,
            "tint": "wheat",
        },
        {
            "id": "p-preserve",
            "name": "Conserva de higo y nuez",
            "category": "Pantry",
            "description": "Conserva con menos azúcar y nueces tostadas.",
            "price": 570.0,
            "available": True,
            "featured": False,
            "allergens": ["Frutos secos"],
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
                {
                    "productId": "p-country",
                    "name": "Pan de masa madre rústico",
                    "qty": 2,
                    "price": 540,
                }
            ],
            "notes": "Por favor, corta un pan en rebanadas.",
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
                {"productId": "p-rye", "name": "Centeno con semillas", "qty": 1, "price": 630},
                {"productId": "p-butter", "name": "Mantequilla cultivada", "qty": 1, "price": 360},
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
                {"productId": "p-cardamom", "name": "Bollos de cardamomo", "qty": 4, "price": 330}
            ],
            "notes": "Una caja, por favor.",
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
                {"productId": "p-olive", "name": "Oliva y romero", "qty": 1, "price": 660},
                {"productId": "p-focaccia", "name": "Focaccia de romero", "qty": 1, "price": 480},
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
                {"productId": "p-babka", "name": "Babka de chocolate", "qty": 1, "price": 720},
                {"productId": "p-cinnamon", "name": "Rollo de canela", "qty": 2, "price": 450},
            ],
            "notes": "Caja de regalo si es posible.",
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
                {"productId": "p-honey-oat", "name": "Pan de avena y miel", "qty": 2, "price": 510}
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
                {
                    "productId": "p-tomato",
                    "name": "Focaccia de tomate y hierbas",
                    "qty": 1,
                    "price": 540,
                },
                {
                    "productId": "p-preserve",
                    "name": "Conserva de higo y nuez",
                    "qty": 1,
                    "price": 570,
                },
            ],
            "notes": "Déjalo en la puerta si llego tarde.",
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
        {"id": "i-flour", "name": "Harina de pan", "stock": 12, "unit": "kg", "low_at": 5},
        {
            "id": "i-wholewheat",
            "name": "Harina integral",
            "stock": 4,
            "unit": "kg",
            "low_at": 3,
        },
        {"id": "i-rye", "name": "Harina de centeno", "stock": 2.0, "unit": "kg", "low_at": 2},
        {"id": "i-salt", "name": "Sal marina", "stock": 1.5, "unit": "kg", "low_at": 0.5},
        {
            "id": "i-butter",
            "name": "Mantequilla cultivada",
            "stock": 1.2,
            "unit": "kg",
            "low_at": 1,
        },
        {
            "id": "i-honey",
            "name": "Miel de flores silvestres",
            "stock": 0.8,
            "unit": "kg",
            "low_at": 0.5,
        },
        {"id": "i-choc", "name": "Chocolate negro", "stock": 1.5, "unit": "kg", "low_at": 1},
        {"id": "i-cardamom", "name": "Cardamomo", "stock": 0.2, "unit": "kg", "low_at": 0.3},
    ]

    session.add_all([InventoryItem(**row) for row in inventory])

    session.add(
        Settings(
            id=1,
            business_name="BANELLA",
            tagline="Pan de masa madre y más",
            phone="+1 (555) 014-2280",
            email="hello@banella.example",
            address="Calle del Molino 48, Willow Creek",
            ordering_open=True,
            notice="Los panes frescos salen cada viernes a las 8:00.",
            pickup_note="Recoge en la puerta de la panadería. Toca la campana de bronce.",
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
