"""API tests. They use an in-memory SQLite database, never the real one."""

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.db import Base, get_session
from app.main import app
from app.seed import seed


@pytest.fixture()
def client():
    """A test client with a fresh, seeded database."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)
    TestingSession = sessionmaker(bind=engine, autoflush=False, autocommit=False)

    with TestingSession() as session:
        seed(session)

    def override_session():
        session = TestingSession()
        try:
            yield session
        finally:
            session.close()

    app.dependency_overrides[get_session] = override_session
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


@pytest.fixture()
def auth_headers(client) -> dict[str, str]:
    """Headers with a valid owner token."""
    response = client.post(
        "/api/auth/login",
        json={"email": "demo@example.com", "password": "demo1234"},
    )
    assert response.status_code == 200
    return {"Authorization": f"Bearer {response.json()['token']}"}


def test_health(client) -> None:
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_snapshot_returns_camel_case(client) -> None:
    response = client.get("/api/db")
    assert response.status_code == 200
    body = response.json()
    assert len(body["products"]) == 12
    assert len(body["orders"]) == 7
    assert len(body["slots"]) == 14
    assert len(body["inventory"]) == 8
    assert body["settings"]["businessName"] == "BANELLA"
    assert body["inventory"][0]["lowAt"] >= 0


def test_login_rejects_a_bad_password(client) -> None:
    response = client.post(
        "/api/auth/login",
        json={"email": "demo@example.com", "password": "wrong"},
    )
    assert response.status_code == 401


def test_writes_need_a_token(client) -> None:
    response = client.post("/api/products", json={"name": "Hidden loaf"})
    assert response.status_code == 401


def test_bad_token_is_rejected(client) -> None:
    response = client.post(
        "/api/products",
        json={"name": "Hidden loaf"},
        headers={"Authorization": "Bearer not-a-token"},
    )
    assert response.status_code == 401


def test_create_and_delete_product(client, auth_headers) -> None:
    created = client.post(
        "/api/products",
        json={
            "name": "Test Loaf",
            "price": 4.5,
            "stock": 3,
            "image": "data:image/png;base64,AAAA",
        },
        headers=auth_headers,
    )
    assert created.status_code == 201
    product = created.json()
    assert product["name"] == "Test Loaf"
    assert product["category"] == "Sourdough"
    assert product["image"] == "data:image/png;base64,AAAA"

    updated = client.patch(
        f"/api/products/{product['id']}",
        json={"price": 5, "image": ""},
        headers=auth_headers,
    )
    assert updated.status_code == 200
    assert updated.json()["price"] == 5
    assert updated.json()["image"] == ""

    deleted = client.delete(f"/api/products/{product['id']}", headers=auth_headers)
    assert deleted.status_code == 204
    assert client.get(f"/api/products/{product['id']}").status_code == 404


def test_create_order_uses_database_prices(client) -> None:
    before = client.get("/api/products/p-country").json()

    response = client.post(
        "/api/orders",
        json={
            "customer": "Test Buyer",
            "email": "buyer@example.com",
            "phone": "555",
            "items": [{"productId": "p-country", "name": "ignored", "qty": 2, "price": 0.01}],
            "pickupDate": "2026-12-11",
            "pickupTime": "09:00",
        },
    )

    assert response.status_code == 201
    order = response.json()
    assert order["total"] == before["price"] * 2
    assert order["items"][0]["price"] == before["price"]
    assert order["status"] == "new"
    assert order["code"].startswith("BAN-")

    after = client.get("/api/products/p-country").json()
    assert after["stock"] == before["stock"] - 2


def test_order_with_unknown_product_fails(client) -> None:
    response = client.post(
        "/api/orders",
        json={
            "customer": "Test Buyer",
            "email": "buyer@example.com",
            "items": [{"productId": "p-nope", "name": "Ghost", "qty": 1, "price": 1}],
            "pickupDate": "2026-12-11",
            "pickupTime": "09:00",
        },
    )
    assert response.status_code == 400


def test_order_cannot_buy_more_than_stock(client) -> None:
    response = client.post(
        "/api/orders",
        json={
            "customer": "Test Buyer",
            "email": "buyer@example.com",
            "items": [{"productId": "p-olive", "name": "Olive", "qty": 99, "price": 11}],
            "pickupDate": "2026-12-11",
            "pickupTime": "09:00",
        },
    )
    assert response.status_code == 409


def test_owner_can_change_an_order_status(client, auth_headers) -> None:
    order_id = client.get("/api/orders").json()[0]["id"]
    response = client.patch(
        f"/api/orders/{order_id}",
        json={"status": "ready"},
        headers=auth_headers,
    )
    assert response.status_code == 200
    assert response.json()["status"] == "ready"


def test_inventory_adjust_never_goes_below_zero(client, auth_headers) -> None:
    response = client.post(
        "/api/inventory/i-flour/adjust",
        json={"delta": -999},
        headers=auth_headers,
    )
    assert response.status_code == 200
    assert response.json()["stock"] == 0


def test_settings_update(client, auth_headers) -> None:
    response = client.patch(
        "/api/settings",
        json={"notice": "Closed this week"},
        headers=auth_headers,
    )
    assert response.status_code == 200
    assert response.json()["notice"] == "Closed this week"
    assert client.get("/api/settings").json()["notice"] == "Closed this week"


def test_slot_update(client, auth_headers) -> None:
    slot_id = client.get("/api/slots").json()[0]["id"]
    response = client.patch(
        f"/api/slots/{slot_id}",
        json={"capacity": 12},
        headers=auth_headers,
    )
    assert response.status_code == 200
    assert response.json()["capacity"] == 12


def test_reset_restores_demo_data(client, auth_headers) -> None:
    client.delete("/api/products/p-country", headers=auth_headers)
    assert client.get("/api/products/p-country").status_code == 404

    response = client.post("/api/admin/reset", headers=auth_headers)
    assert response.status_code == 200
    assert client.get("/api/products/p-country").status_code == 200
