from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict


class BorrowBookRequest(BaseModel):
    member_id: int
    book_id: int


class ReturnBookRequest(BaseModel):
    borrowing_id: int


class BorrowingResponse(BaseModel):
    id: int
    member_id: int
    book_id: int
    borrow_date: datetime
    due_date: datetime
    return_date: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)