from fastapi import APIRouter, Depends, HTTPException, status
from crud import get_repository
from crud.event_crud import EventRepository
from models.base import ResponseStatus, BaseResponseModel
from models.event import EventCreate, EventUpdate


router = APIRouter()


# Add CRUD for events here
@router.get("/")
async def get_events(
    event_repo: EventRepository = Depends(get_repository("event")),
):
    obj = await event_repo.get_multi()
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Events fetched successfully", data=obj
    )


@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_event(
    event: EventCreate,
    event_repo: EventRepository = Depends(get_repository("event")),
):
    obj = await event_repo.create(obj_in=event)
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Event created successfully", data=obj
    )


@router.put("/{event_id}")
async def update_event(
    event_id: int,
    event: EventUpdate,
    event_repo: EventRepository = Depends(get_repository("event")),
):
    obj = await event_repo.get(event_id)
    if not obj:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Event not found"
        )
    obj = await event_repo.update(db_obj=obj, obj_in=event)
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Event updated successfully", data=obj
    )


@router.delete("/{event_id}")
async def delete_event(
    event_id: int,
    event_repo: EventRepository = Depends(get_repository("event")),
):
    obj = await event_repo.get(event_id)
    if not obj:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Event not found"
        )
    await event_repo.delete(event_id)
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Event deleted successfully"
    )
