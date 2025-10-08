from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, or_
from models.customer import Customer, CustomerCreate, CustomerUpdate
from crud.base_crud import BaseRepository
from crud import RepositoryRegistry


@RepositoryRegistry.register("customer")
class CustomerRepository(BaseRepository[Customer, CustomerCreate, CustomerUpdate]):

    def __init__(self, db: AsyncSession):
        super().__init__(Customer, db)

    async def search(self, query: str) -> list[Customer]:
        """
        Search for customers by name, email, phone number, mobile number, or address.

        :param query: The search query
        :return: A list of customers that match the search query
        """
        search_pattern = f"%{query}%"

        stmt = select(Customer).where(
            or_(
                Customer.first_name.ilike(search_pattern),
                Customer.last_name.ilike(search_pattern),
                Customer.email.ilike(search_pattern),
                Customer.phone_no.ilike(search_pattern),
                Customer.mobile_no.ilike(search_pattern),
                Customer.address.ilike(search_pattern),
            )
        )
        result = await self.db.execute(stmt)
        return result.scalars().all()

    async def get_by_email(self, email: str) -> Customer | None:
        """
        Get a customer by email.

        :param email: The email of the customer
        :return: The customer with the given email, or None if not found
        """
        stmt = select(Customer).where(Customer.email == email)
        result = await self.db.execute(stmt)
        return result.scalars().first()
