from sqlalchemy import String, Integer
from sqlalchemy.orm import Mapped, mapped_column, relationship
from datetime import datetime
from sqlalchemy import DateTime, func

from app.db.base import Base


class Book(Base):
    __tablename__ = "books"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)

    title: Mapped[str] = mapped_column(String(255), nullable=False)

    author: Mapped[str] = mapped_column(String(255), nullable=False)

    isbn: Mapped[str] = mapped_column(String(20), unique=True, nullable=False)

    category: Mapped[str] = mapped_column(String(100), nullable=False)

    published_year: Mapped[int] = mapped_column(Integer)

    total_copies: Mapped[int] = mapped_column(default=1)

    available_copies: Mapped[int] = mapped_column(default=1)

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )

    borrowings = relationship(
    "Borrowing",
    back_populates="book",
    cascade="all, delete-orphan"
)