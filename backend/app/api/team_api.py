from fastapi import APIRouter, Depends, HTTPException, status
from crud import get_repository
from crud.event_crud import TeamRepository
from models.base import ResponseStatus, BaseResponseModel
from models.event import Team

router = APIRouter()


# Add CRUD for teams here
@router.get("/")
async def get_teams(
    team_repo: TeamRepository = Depends(get_repository("team")),
):
    obj = await team_repo.get_multi()
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Teams fetched successfully", data=obj
    )


@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_team(
    team: Team,
    team_repo: TeamRepository = Depends(get_repository("team")),
):
    obj = await team_repo.create(obj_in=team)
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Team created successfully", data=obj
    )


@router.put("/{team_id}")
async def update_team(
    team_id: int,
    team: Team,
    team_repo: TeamRepository = Depends(get_repository("team")),
):
    obj = await team_repo.get(team_id)
    if not obj:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Team not found"
        )
    obj = await team_repo.update(db_obj=obj, obj_in=team)
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Team updated successfully", data=obj
    )


@router.delete("/{team_id}")
async def delete_team(
    team_id: int,
    team_repo: TeamRepository = Depends(get_repository("team")),
):
    obj = await team_repo.get(team_id)
    if not obj:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Team not found"
        )
    await team_repo.delete(team_id)
    return BaseResponseModel(
        status=ResponseStatus.SUCCESS, message="Team deleted successfully"
    )
