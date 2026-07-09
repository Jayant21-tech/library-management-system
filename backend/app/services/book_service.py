from sqlalchemy.orm import Session

from app.repositories.book_repository import book_repository
from app.schemas.book import BookCreate, BookUpdate
from fastapi import HTTPException
from sqlalchemy.exc import IntegrityError
from app.core.logger import logger

class BookService:

    def create_book(self, db: Session, book: BookCreate):
        # return book_repository.create(db, book)
        logger.info(f"Creating book: {book.title}")
        try:
            created_book = book_repository.create(db, book)

            logger.info(
            f"Book created successfully. ID={created_book.id}, ISBN={created_book.isbn}")

            return created_book

        except IntegrityError:
            db.rollback()

            logger.error(
            f"Duplicate ISBN attempted: {book.isbn}"
        )

            raise HTTPException(
                status_code=409,
                detail="Book with this ISBN already exists."
            )

    def get_book(self, db: Session, book_id: int):
        return book_repository.get(db, book_id)

    def get_books(self, db: Session):
        return book_repository.get_all(db)

    def update_book(self, db: Session, book_id: int, book: BookUpdate):

        db_book = book_repository.get(db, book_id)

        if not db_book:
            return None

        return book_repository.update(db, db_book, book)

    def delete_book(self, db: Session, book_id: int):

        db_book = book_repository.get(db, book_id)

        if not db_book:
            return False

        book_repository.delete(db, db_book)

        return True


book_service = BookService()