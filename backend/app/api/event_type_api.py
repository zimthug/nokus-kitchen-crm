from fastapi import APIRouter, Depends, HTTPException, status
from crud import get_repository
from crud.event_crud import EventTypeRepository
from models.base import ResponseStatus, BaseResponseModel
from models.event import EventType

router = APIRouter()


# Add CRUD for event_types here
@router.get("/")
async def get_event_types(
    event_type_repo: EventTypeRepository = Depends(get_repository("event_type")),
):
    obj = await event_type_repo.get_multi()
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Event types fetched successfully", data=obj
    )


@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_event_type(
    event_type: EventType,
    event_type_repo: EventTypeRepository = Depends(get_repository("event_type")),
):
    obj = await event_type_repo.create(obj_in=event_type)
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Event type created successfully", data=obj
    )


@router.put("/{event_type_id}")
async def update_event_type(
    event_type_id: int,
    event_type: EventType,
    event_type_repo: EventTypeRepository = Depends(get_repository("event_type")),
):
    obj = await event_type_repo.get(event_type_id)
    if not obj:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Event type not found"
        )
    obj = await event_type_repo.update(db_obj=obj, obj_in=event_type)
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Event type updated successfully", data=obj
    )


@router.delete("/{event_type_id}")
async def delete_event_type(
    event_type_id: int,
    event_type_repo: EventTypeRepository = Depends(get_repository("event_type")),
):
    obj = await event_type_repo.get(event_type_id)
    if not obj:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Event type not found"
        )
    await event_type_repo.delete(event_type_id)
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Event type deleted successfully"
    )
