from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, or_
from models.customer import Customer, CustomerCreate, CustomerUpdate, CustomerEvent
from models.event import Event, EventBase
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

    async def create_event(self, customer_id: int, event: EventBase) -> CustomerEvent:
        """
        Create an event for a specific customer.

        :param customer_id: The ID of the customer
        :param event: The event data
        :return: The created event
        """
        db_event = Event(**event.dict(), customer_id=customer_id)
        self.db.add(db_event)
        await self.db.commit()
        await self.db.refresh(db_event)
        return db_event

    async def get_customer_events(self, customer_id: int) -> CustomerEvent | None:
        """
        Get all events for a specific customer.

        :param customer_id: The ID of the customer
        :return: A CustomerEvent object containing the customer and their events, or None if the customer does not exist
        """
        stmt = select(Customer).where(Customer.id == customer_id)
        result = await self.db.execute(stmt)
        customer = result.scalars().first()
        if not customer:
            return None

        stmt = select(Event).where(Event.customer_id == customer_id).order_by(Event.event_start_date.desc())
        result = await self.db.execute(stmt)
        events = result.scalars().all()

        return CustomerEvent(customer=customer, events=events)
