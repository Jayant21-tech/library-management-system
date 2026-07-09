from sqlalchemy.orm import Session

from app.repositories.member_repository import member_repository
from app.schemas.member import MemberCreate, MemberUpdate
from app.core.logger import logger


class MemberService:

    def create_member(self, db: Session, member: MemberCreate):

        # logger.info(f"Creating member: {member.full_name}")
        # return member_repository.create(db, member)

        logger.info(f"Creating member: {member.full_name}")

        created_member = member_repository.create(db, member)

        logger.info(
            f"Member created successfully. ID={created_member.id}"
        )

        return created_member

    def get_member(self, db: Session, member_id: int):
        return member_repository.get(db, member_id)

    def get_members(self, db: Session):
        return member_repository.get_all(db)

    def update_member(self, db: Session, member_id: int, member: MemberUpdate):

        db_member = member_repository.get(db, member_id)

        if not db_member:
            return None

        return member_repository.update(db, db_member, member)

    def delete_member(self, db: Session, member_id: int):

        db_member = member_repository.get(db, member_id)

        if not db_member:
            return False

        member_repository.delete(db, db_member)

        return True


member_service = MemberService()