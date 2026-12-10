"""Login and token helpers.

The token is signed with HMAC-SHA256 using ``AUTH_SECRET`` so the server can
check it without storing sessions in a database.
"""

import base64
import hashlib
import hmac
import json
import os
import time
from typing import Annotated

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

ADMIN_EMAIL = os.getenv("ADMIN_EMAIL", "demo@example.com").strip().lower()
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "demo1234")
AUTH_SECRET = os.getenv("AUTH_SECRET", "dev-only-secret-change-me")
TOKEN_TTL_SECONDS = int(os.getenv("AUTH_TOKEN_TTL_SECONDS", str(60 * 60 * 12)))

bearer = HTTPBearer(auto_error=False)

UNAUTHORIZED = HTTPException(
    status_code=status.HTTP_401_UNAUTHORIZED,
    detail="Sign in to do that",
    headers={"WWW-Authenticate": "Bearer"},
)


def _sign(payload: bytes) -> str:
    """Return the signature for a payload."""
    return hmac.new(AUTH_SECRET.encode(), payload, hashlib.sha256).hexdigest()


def create_token(email: str) -> str:
    """Return a signed token for an email address."""
    expires = int(time.time()) + TOKEN_TTL_SECONDS
    payload = json.dumps({"sub": email, "exp": expires}, separators=(",", ":"))
    raw = payload.encode()
    body = base64.urlsafe_b64encode(raw).decode().rstrip("=")
    return f"{body}.{_sign(raw)}"


def read_token(token: str) -> dict:
    """Return the token payload, or raise 401 when it is not valid."""
    try:
        body, signature = token.split(".", 1)
        raw = base64.urlsafe_b64decode(body + "=" * (-len(body) % 4))
    except Exception as error:  # noqa: BLE001 - any parse error means "bad token"
        raise UNAUTHORIZED from error
    if not hmac.compare_digest(signature, _sign(raw)):
        raise UNAUTHORIZED
    try:
        payload = json.loads(raw)
    except ValueError as error:
        raise UNAUTHORIZED from error
    if int(payload.get("exp", 0)) < time.time():
        raise UNAUTHORIZED
    return payload


def check_password(email: str, password: str) -> str | None:
    """Return the admin email when the password is correct."""
    if email.strip().lower() != ADMIN_EMAIL:
        return None
    if not hmac.compare_digest(password, ADMIN_PASSWORD):
        return None
    return ADMIN_EMAIL


def require_admin(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)] = None,
) -> str:
    """FastAPI dependency that asks for a valid token."""
    if credentials is None:
        raise UNAUTHORIZED
    return str(read_token(credentials.credentials)["sub"])


__all__ = [
    "ADMIN_EMAIL",
    "bearer",
    "check_password",
    "create_token",
    "read_token",
    "require_admin",
]
