from fastapi import APIRouter

from .customer_api import router as customer_router


api_router = APIRouter()
api_router.include_router(customer_router, prefix="/customers", tags=["customers"])
