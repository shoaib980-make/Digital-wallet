from fastapi import APIRouter

from app.core.config import settings
from app.core.database import check_database_health

router = APIRouter(tags=["health"])


@router.get("/api/health")
def health_check() -> dict[str, str]:
    """Report API and database readiness status."""
    db_ok = check_database_health()
    return {
        "status": "ok" if db_ok else "degraded",
        "database": "connected" if db_ok else "unavailable",
        "environment": settings.app_env,
    }
