from fastapi import APIRouter, Depends, HTTPException, status, Query

from crud.customer_crud import CustomerRepository
from models.customer import CustomerCreate
from models.event import EventBase
from models.base import ResponseStatus, BaseResponseModel
from crud import get_repository


router = APIRouter()


@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_customer(
    customer: CustomerCreate,
    customer_repo: CustomerRepository = Depends(get_repository("customer")),
):
    # check if email already exists
    existing_customer = await customer_repo.get_by_email(customer.email)
    if existing_customer:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered",
        )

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


@router.put("/{customer_id}")
async def update_customer(
    customer_id: int,
    customer: CustomerCreate,
    customer_repo: CustomerRepository = Depends(get_repository("customer")),
):
    obj = await customer_repo.get(customer_id)
    if not obj:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Customer not found"
        )
    obj = await customer_repo.update(db_obj=obj, obj_in=customer)
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Customer updated successfully", data=obj
    )


@router.get("/search/")
async def search_customers(
    query: str = Query(..., min_length=3, max_length=50),
    customer_repo: CustomerRepository = Depends(get_repository("customer")),
):
    obj = await customer_repo.search(query)
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS,
        message="Customers fetched successfully",
        data=obj,
    )


@router.post("/{customer_id}/events/", status_code=status.HTTP_201_CREATED)
async def create_event_for_customer(
    customer_id: int,
    event: EventBase,
    customer_repo: CustomerRepository = Depends(get_repository("customer")),
):
    obj = await customer_repo.create_event(customer_id, event)
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Customer event created successfully", data=obj
    )


@router.get("/{customer_id}/events/")
async def get_customer_events(
    customer_id: int,
    customer_repo: CustomerRepository = Depends(get_repository("customer")),
):
    obj = await customer_repo.get_customer_events(customer_id)
    if obj is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Customer not found"
        )
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS,
        message="Customer events fetched successfully",
        data=obj,
    )
