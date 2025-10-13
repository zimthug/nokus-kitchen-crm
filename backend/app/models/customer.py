import enum
from sqlmodel import SQLModel, Field
from pydantic import EmailStr
from sqlalchemy.dialects.postgresql import TEXT
from .base import BaseIdAndTimestampsModel
from .event import Event


class CustomerStatus(str, enum.Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    PROSPECT = "prospect"
    CLOSED = "closed"


class CustomerBase(SQLModel):
    first_name: str
    last_name: str
    email: EmailStr = Field(index=True, unique=True)
    phone_no: str = Field(max_length=15)
    mobile_no: str | None = Field(max_length=15)
    address: str | None = Field(sa_column=TEXT)
    status: CustomerStatus = CustomerStatus.PROSPECT
    notes: str | None = Field(sa_column=TEXT)


class Customer(BaseIdAndTimestampsModel, CustomerBase, SQLModel, table=True):
    __tablename__ = "customers"


class CustomerCreate(CustomerBase):
    pass


class CustomerUpdate(CustomerBase):
    pass


class CustomerEvent(SQLModel):
    customer: Customer
    events: list[Event] = []
