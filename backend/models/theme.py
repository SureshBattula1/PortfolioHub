from pydantic import BaseModel, Field
from typing import List
from datetime import datetime

class Theme(BaseModel):
    id: int
    name: str
    category: str  # creative, professional, business, technical, entertainment
    description: str
    color: str
    accent: str
    image: str
    features: List[str]
    premium: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class ThemeResponse(BaseModel):
    id: int
    name: str
    category: str
    description: str
    color: str
    accent: str
    image: str
    features: List[str]
    premium: bool = False