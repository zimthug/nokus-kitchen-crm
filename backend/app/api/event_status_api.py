from fastapi import APIRouter, Depends, HTTPException, status
from crud import get_repository
from crud.event_crud import EventStatusRepository
from models.base import ResponseStatus, BaseResponseModel
from models.event import EventStatus

router = APIRouter()


# Add CRUD for event_statuses here
@router.get("/")
async def get_event_statuses(
    event_status_repo: EventStatusRepository = Depends(get_repository("event_status")),
):
    obj = await event_status_repo.get_multi()
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Event statuses fetched successfully", data=obj
    )


@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_event_status(
    event_status: EventStatus,
    event_status_repo: EventStatusRepository = Depends(get_repository("event_status")),
):
    obj = await event_status_repo.create(obj_in=event_status)
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Event status created successfully", data=obj
    )


@router.put("/{event_status_id}")
async def update_event_status(
    event_status_id: int,
    event_status: EventStatus,
    event_status_repo: EventStatusRepository = Depends(get_repository("event_status")),
):
    obj = await event_status_repo.get(event_status_id)
    if not obj:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Event status not found"
        )
    obj = await event_status_repo.update(db_obj=obj, obj_in=event_status)
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Event status updated successfully", data=obj
    )


@router.delete("/{event_status_id}")
async def delete_event_status(
    event_status_id: int,
    event_status_repo: EventStatusRepository = Depends(get_repository("event_status")),
):
    obj = await event_status_repo.get(event_status_id)
    if not obj:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Event status not found"
        )
    await event_status_repo.delete(event_status_id)
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Event status deleted successfully"
    )
