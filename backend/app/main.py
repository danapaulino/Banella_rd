"""FastAPI application entry point."""

from fastapi import FastAPI

app = FastAPI(title="BANELLA API", version="0.1.0")


@app.get("/api/health")
def health() -> dict[str, str]:
    """Return a simple liveness response."""
    return {"status": "ok"}
