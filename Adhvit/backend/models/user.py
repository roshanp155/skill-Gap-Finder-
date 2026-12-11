from typing import List, Optional
from datetime import datetime
from pydantic import BaseModel, Field

class UserProfileBase(BaseModel):
    name: str = Field(..., example="Meet Patidar")
    email: Optional[str] = Field(None, example="meet.patidar@sih.gov.in")
    degree: str = Field(..., example="B.Tech in Computer Science & Engineering")
    target_role: str = Field(..., example="MoSPI Statistical Data Analyst")
    current_skills: List[str] = Field(default_factory=list, example=["Python", "SQL", "Git"])
    completed_modules: int = Field(default=0, ge=0, example=14)

class UserProfileCreate(UserProfileBase):
    pass

class UserProfileUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    degree: Optional[str] = None
    target_role: Optional[str] = None
    current_skills: Optional[List[str]] = None
    completed_modules: Optional[int] = None

class UserProfileResponse(UserProfileBase):
    id: str = Field(..., alias="_id", example="66c9f28a9b9a1e001f3c8e4a")
    readiness_score: float = Field(default=0.0, ge=0.0, le=100.0, example=78.0)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }
