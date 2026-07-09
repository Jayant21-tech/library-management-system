from pydantic import BaseModel, ConfigDict
from typing import Optional


class BookBase(BaseModel):
    title: str
    author: str
    isbn: str
    category: str
    published_year: int
    total_copies: int
    available_copies: int


class BookCreate(BookBase):
    pass


class BookUpdate(BaseModel):
    title: Optional[str] = None
    author: Optional[str] = None
    isbn: Optional[str] = None
    category: Optional[str] = None
    published_year: Optional[int] = None
    total_copies: Optional[int] = None
    available_copies: Optional[int] = None


class BookResponse(BookBase):
    id: int

    model_config = ConfigDict(from_attributes=True)