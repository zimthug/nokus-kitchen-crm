from sqlalchemy.ext.asyncio import AsyncSession
from models.customer import Customer, CustomerCreate, CustomerUpdate
from crud.base_crud import BaseRepository
from crud import RepositoryRegistry


@RepositoryRegistry.register("customer")
class CustomerRepository(BaseRepository[Customer, CustomerCreate, CustomerUpdate]):

    def __init__(self, db: AsyncSession):
        super().__init__(Customer, db)

    # async def create(self, *, obj_in: CustomerCreate) -> Customer:
    #     return await super().create(obj_in=obj_in)
