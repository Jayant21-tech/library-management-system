from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, EmailStr

from app.models.enums import MemberStatus


class MemberBase(BaseModel):
    membership_number: str
    full_name: str
    email: EmailStr
    phone: str
    address: str
    status: MemberStatus = MemberStatus.ACTIVE


class MemberCreate(MemberBase):
    pass


class MemberUpdate(BaseModel):
    membership_number: Optional[str] = None
    full_name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    status: Optional[MemberStatus] = None


class MemberResponse(MemberBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)