from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from crud.base_crud import BaseRepository
from crud import RepositoryRegistry
from models.event import Event, EventCreate, EventUpdate, EventType, EventStatus, Team


@RepositoryRegistry.register("event")
class EventRepository(BaseRepository[Event, EventCreate, EventUpdate]):

    def __init__(self, db: AsyncSession):
        super().__init__(Event, db)


@RepositoryRegistry.register("event_type")
class EventTypeRepository(BaseRepository[EventType, None, None]):

    def __init__(self, db: AsyncSession):
        super().__init__(EventType, db)

    async def get_multi(self):
        result = await self.db.execute(
            select(self.model).order_by(self.model.name)
        )
        return result.scalars().all()


@RepositoryRegistry.register("event_status")
class EventStatusRepository(BaseRepository[EventStatus, None, None]):

    def __init__(self, db: AsyncSession):
        super().__init__(EventStatus, db)

    async def get_multi(self):
        result = await self.db.execute(
            select(self.model).order_by(self.model.ordering)
        )
        return result.scalars().all()


@RepositoryRegistry.register("team")
class TeamRepository(BaseRepository[Team, None, None]):

    def __init__(self, db: AsyncSession):
        super().__init__(Team, db)
