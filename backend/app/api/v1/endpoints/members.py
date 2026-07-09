from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.schemas.member import MemberCreate, MemberUpdate, MemberResponse
from app.services.member_service import member_service

router = APIRouter(prefix="/members", tags=["Members"])


@router.post("/", response_model=MemberResponse)
def create_member(member: MemberCreate, db: Session = Depends(get_db)):
    return member_service.create_member(db, member)


@router.get("/", response_model=List[MemberResponse])
def get_members(db: Session = Depends(get_db)):
    return member_service.get_members(db)


@router.get("/{member_id}", response_model=MemberResponse)
def get_member(member_id: int, db: Session = Depends(get_db)):
    member = member_service.get_member(db, member_id)

    if not member:
        raise HTTPException(status_code=404, detail="Member not found")

    return member


@router.put("/{member_id}", response_model=MemberResponse)
def update_member(
    member_id: int,
    member: MemberUpdate,
    db: Session = Depends(get_db),
):
    updated = member_service.update_member(db, member_id, member)

    if not updated:
        raise HTTPException(status_code=404, detail="Member not found")

    return updated


@router.delete("/{member_id}")
def delete_member(member_id: int, db: Session = Depends(get_db)):
    deleted = member_service.delete_member(db, member_id)

    if not deleted:
        raise HTTPException(status_code=404, detail="Member not found")

    return {"message": "Member deleted successfully"}