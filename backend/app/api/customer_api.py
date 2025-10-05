from fastapi import APIRouter, Depends, HTTPException, status

from crud.customer_crud import CustomerRepository
from models.customer import CustomerCreate
from models.base import ResponseStatus, BaseResponseModel
from crud import get_repository


router = APIRouter()


@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_customer(
    customer: CustomerCreate,
    customer_repo: CustomerRepository = Depends(get_repository("customer")),
):
    obj = await customer_repo.create(obj_in=customer)
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Customer created successfully", data=obj
    )


@router.get("/")
async def get_customers(
    customer_repo: CustomerRepository = Depends(get_repository("customer")),
):
    obj = await customer_repo.get_multi()
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS,
        message="Customers fetched successfully",
        data=obj,
    )


@router.get("/{customer_id}")
async def get_customer(
    customer_id: int,
    customer_repo: CustomerRepository = Depends(get_repository("customer")),
):
    obj = await customer_repo.get(customer_id)
    if not obj:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Customer not found"
        )
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Customer fetched successfully", data=obj
    )
