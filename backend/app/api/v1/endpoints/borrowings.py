from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.schemas.borrowing import (
    BorrowBookRequest,
    ReturnBookRequest,
    BorrowingResponse,
)
from app.services.borrowing_service import borrowing_service

router = APIRouter(
    prefix="/borrowings",
    tags=["Borrowings"]
)


@router.post("/borrow", response_model=BorrowingResponse)
def borrow_book(
    request: BorrowBookRequest,
    db: Session = Depends(get_db)
):
    return borrowing_service.borrow_book(
        db,
        request.member_id,
        request.book_id
    )


@router.post("/return", response_model=BorrowingResponse)
def return_book(
    request: ReturnBookRequest,
    db: Session = Depends(get_db)
):
    return borrowing_service.return_book(
        db,
        request.borrowing_id
    )


@router.get("/", response_model=List[BorrowingResponse])
def get_borrowings(
    db: Session = Depends(get_db)
):
    return borrowing_service.get_all(db)


@router.get("/{borrowing_id}", response_model=BorrowingResponse)
def get_borrowing(
    borrowing_id: int,
    db: Session = Depends(get_db)
):
    return borrowing_service.get(
        db,
        borrowing_id
    )