from sqlmodel import Column, SQLModel, Field
from pydantic import EmailStr
from sqlalchemy.dialects.postgresql import JSONB, TEXT
from datetime import datetime
from .base import BaseIdAndTimestampsModel


class EventStatus(SQLModel, table=True):
    __tablename__ = "event_statuses"

    id: int | None = Field(default=None, primary_key=True)
    name: str = Field(index=True, unique=True)
    color: str | None = Field(max_length=7)  # Hex color code
    ordering: int = Field(default=0, index=True)


class EventType(SQLModel, table=True):
    __tablename__ = "event_types"

    id: int | None = Field(default=None, primary_key=True)
    name: str = Field(index=True, unique=True)
    color: str | None = Field(max_length=7)  # Hex color code


class Team(SQLModel, table=True):
    __tablename__ = "teams"

    id: int | None = Field(default=None, primary_key=True)
    name: str = Field(index=True, unique=True)
    description: str | None = Field(sa_column=TEXT)


class EventBase(SQLModel):
    name: str
    description: str | None = Field(sa_column=TEXT)
    event_start_date: datetime
    event_end_date: datetime
    location: str | None
    status_id: int = Field(default=None, foreign_key="event_statuses.id")
    type_id: int = Field(default=None, foreign_key="event_types.id")
    number_of_guests: int | None
    meal_list: dict | None = Field(sa_column=Column(JSONB))
    contact_name: str | None = None
    contact_email: EmailStr | None = Field(default=None, index=True)
    contact_phone: str | None = Field(default=None, max_length=15)
    notes: str | None = Field(sa_column=TEXT)
    team_id: int = Field(default=None, foreign_key="teams.id")


class Event(BaseIdAndTimestampsModel, EventBase, SQLModel, table=True):
    __tablename__ = "events"
    customer_id: int = Field(default=None, foreign_key="customers.id")


class EventCreate(EventBase):
    customer_id: int


class EventUpdate(EventBase):
    pass
