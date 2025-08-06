from pydantic import BaseModel, Field, EmailStr
from typing import Optional
from datetime import datetime
import uuid

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserSubscription(BaseModel):
    plan: str = "free"
    status: str = "active"
    expires_at: Optional[datetime] = None
    trial_used: bool = False

class UserPortfolioRef(BaseModel):
    id: Optional[str] = None
    theme_id: Optional[int] = None
    published: bool = False

class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    password_hash: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    # Subscription information
    subscription: UserSubscription = Field(default_factory=UserSubscription)
    
    # Portfolio reference
    portfolio: UserPortfolioRef = Field(default_factory=UserPortfolioRef)
    
    # Profile information
    avatar: Optional[str] = None
    is_verified: bool = False
    last_login: Optional[datetime] = None

    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class UserResponse(BaseModel):
    id: str
    name: str
    email: EmailStr
    subscription: UserSubscription
    portfolio: UserPortfolioRef
    avatar: Optional[str] = None
    is_verified: bool = False
    created_at: datetime
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }