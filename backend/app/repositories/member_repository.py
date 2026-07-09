from sqlalchemy.orm import Session

from app.models.member import Member
from app.schemas.member import MemberCreate, MemberUpdate


class MemberRepository:

    def create(self, db: Session, member: MemberCreate):
        db_member = Member(**member.model_dump())

        db.add(db_member)
        db.commit()
        db.refresh(db_member)

        return db_member

    def get(self, db: Session, member_id: int):
        return db.query(Member).filter(Member.id == member_id).first()

    def get_all(self, db: Session):
        return db.query(Member).all()

    def update(self, db: Session, db_member: Member, member: MemberUpdate):

        for key, value in member.model_dump(exclude_unset=True).items():
            setattr(db_member, key, value)

        db.commit()
        db.refresh(db_member)

        return db_member

    def delete(self, db: Session, db_member: Member):

        db.delete(db_member)
        db.commit()


member_repository = MemberRepository()