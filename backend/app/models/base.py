from datetime import datetime
from sqlmodel import SQLModel, Field
from sqlalchemy import text


class BaseIdAndTimestampsModel(SQLModel):
    __abstract__ = True

    id: int | None = Field(default=None, primary_key=True)
    created_at: datetime = Field(default=datetime.now(),
                                 sa_column_kwargs={"server_default": text("current_timestamp(0)")},)
    updated_at: datetime = Field(default=datetime.now(),
                                 sa_column_kwargs={"onupdate": text("current_timestamp(0)")})

    created_by: str | None = Field(default=None, max_length=120)

    updated_by: str | None = Field(default=None, max_length=120)
