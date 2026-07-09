from datetime import datetime

from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.book import Book
from app.models.member import Member
from app.repositories.borrowing_repository import borrowing_repository
from app.core.logger import logger

class BorrowingService:

    def borrow_book(self, db: Session, member_id: int, book_id: int):

        member = db.query(Member).filter(Member.id == member_id).first()

        logger.info(
        f"Borrow request received. Member={member_id}, Book={book_id}"
        )

        if not member:
            logger.warning(f"Borrow failed. Member {member_id} not found.")

            raise HTTPException(
                status_code=404,
                detail="Member not found"
            )

        book = db.query(Book).filter(Book.id == book_id).first()

        if not book:
            logger.warning(f"Borrow failed. Book {book_id} not found.")

            raise HTTPException(
                status_code=404,
                detail="Book not found"
            )

        if book.available_copies <= 0:
            logger.warning(
                f"Borrow failed. Book '{book.title}' has no available copies."
            )

            raise HTTPException(
                status_code=409,
                detail="Book is not available"
            )

        active = borrowing_repository.get_active_borrowing(
            db,
            member_id,
            book_id
        )

        if active:
            logger.warning(
            f"Borrow failed. Member {member_id} already borrowed Book {book_id}."
            )

            raise HTTPException(
                status_code=409,
                detail="Member already borrowed this book"
            )

        borrowing = borrowing_repository.create(
            db,
            member_id,
            book_id
        )

        logger.info(
        f"Borrowing created successfully. Borrowing ID={borrowing.id}"
        )

        book.available_copies -= 1

        db.commit()
        db.refresh(book)

        logger.info(
        f"Available copies updated for Book {book.id}. Remaining={book.available_copies}"
        )

        return borrowing

    def return_book(self, db: Session, borrowing_id: int):

        logger.info(
        f"Return request received. Borrowing ID={borrowing_id}"
        )

        borrowing = borrowing_repository.get(
            db,
            borrowing_id
        )

        if not borrowing:
            logger.warning(
            f"Return failed. Borrowing {borrowing_id} not found."
            )
            raise HTTPException(
                status_code=404,
                detail="Borrowing record not found"
            )

        if borrowing.return_date:
            logger.warning(
            f"Return failed. Borrowing {borrowing_id} already returned."
            )

            raise HTTPException(
                status_code=409,
                detail="Book already returned"
            )

        borrowing.return_date = datetime.utcnow()

        borrowing.book.available_copies += 1

        db.commit()

        db.refresh(borrowing)

        logger.info(
            f"Book returned successfully. Borrowing ID={borrowing.id}"
        )

        logger.info(
            f"Available copies for Book {borrowing.book.id} = {borrowing.book.available_copies}"
        )

        return borrowing

    def get_all(self, db: Session):
        return borrowing_repository.get_all(db)

    def get(self, db: Session, borrowing_id: int):
        return borrowing_repository.get(db, borrowing_id)


borrowing_service = BorrowingService()