"""Routes for the owner login."""

from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status

from app.schemas import LoginIn, TokenOut
from app.security import ADMIN_EMAIL, check_password, create_token, require_admin

router = APIRouter(prefix="/api/auth", tags=["auth"])

AdminDep = Annotated[str, Depends(require_admin)]


@router.post("/login", response_model=TokenOut)
def login(payload: LoginIn) -> TokenOut:
    """Check the email and password, then return a signed token."""
    email = check_password(payload.email, payload.password)
    if email is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Wrong email or password",
        )
    return TokenOut(token=create_token(email), email=email)


@router.get("/me")
def me(email: AdminDep) -> dict[str, str]:
    """Return the signed-in owner."""
    return {"email": email}


__all__ = ["ADMIN_EMAIL", "router"]
