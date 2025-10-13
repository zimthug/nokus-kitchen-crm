from fastapi import APIRouter

from .customer_api import router as customer_router
from .event_api import router as event_router
from .event_status_api import router as event_status_router
from .event_type_api import router as event_type_router
from .team_api import router as team_router


api_router = APIRouter()
api_router.include_router(customer_router, prefix="/customers", tags=["customers"])
api_router.include_router(event_router, prefix="/events", tags=["events"])
api_router.include_router(event_status_router, prefix="/event-statuses", tags=["event-statuses"])
api_router.include_router(event_type_router, prefix="/event-types", tags=["event-types"])
api_router.include_router(team_router, prefix="/teams", tags=["teams"])
