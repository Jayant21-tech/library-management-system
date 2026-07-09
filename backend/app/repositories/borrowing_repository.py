from datetime import datetime

from sqlalchemy.orm import Session

from app.models.borrowing import Borrowing


class BorrowingRepository:

    def create(self, db: Session, member_id: int, book_id: int):

        borrowing = Borrowing(
            member_id=member_id,
            book_id=book_id
        )

        db.add(borrowing)
        db.commit()
        db.refresh(borrowing)

        return borrowing

    def get(self, db: Session, borrowing_id: int):
        return db.query(Borrowing).filter(
            Borrowing.id == borrowing_id
        ).first()

    def get_all(self, db: Session):
        return db.query(Borrowing).all()

    def get_active_borrowing(
        self,
        db: Session,
        member_id: int,
        book_id: int
    ):
        return (
            db.query(Borrowing)
            .filter(
                Borrowing.member_id == member_id,
                Borrowing.book_id == book_id,
                Borrowing.return_date.is_(None)
            )
            .first()
        )

    def return_book(self, db: Session, borrowing: Borrowing):

        borrowing.return_date = datetime.utcnow()

        db.commit()
        db.refresh(borrowing)

        return borrowing


borrowing_repository = BorrowingRepository()