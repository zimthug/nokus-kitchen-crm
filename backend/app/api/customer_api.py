from fastapi import APIRouter, Depends, status

from crud.customer_crud import CustomerRepository
from models.customer import CustomerCreate
from crud import get_repository


router = APIRouter()


@router.post("/create", status_code=status.HTTP_201_CREATED)
async def create_customer(customer: CustomerCreate,
                          customer_repo: CustomerRepository = Depends(get_repository("customer"))):
    return await customer_repo.create(obj_in=customer)


@router.get("/")
async def get_customers(customer_repo: CustomerRepository = Depends(get_repository("customer"))):
    return await customer_repo.get_multi()


@router.get("/{customer_id}")
async def get_customer(customer_id: int,
                       customer_repo: CustomerRepository = Depends(get_repository("customer"))):
    return await customer_repo.get(customer_id)
