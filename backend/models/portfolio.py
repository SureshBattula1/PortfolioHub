from pydantic import BaseModel, Field
from typing import Dict, List, Optional, Any
from datetime import datetime
import uuid

class PersonalInfo(BaseModel):
    name: str = ""
    title: str = ""
    bio: str = ""
    email: str = ""
    phone: str = ""
    location: str = ""
    avatar: str = ""

class AboutSection(BaseModel):
    title: str = "About Me"
    content: str = ""

class Experience(BaseModel):
    title: str = ""
    company: str = ""
    period: str = ""
    description: str = ""

class Project(BaseModel):
    title: str = ""
    category: str = ""
    image: str = ""
    description: str = ""

class Testimonial(BaseModel):
    name: str = ""
    role: str = ""
    content: str = ""
    avatar: str = ""

class PortfolioSections(BaseModel):
    about: AboutSection = Field(default_factory=AboutSection)
    experience: List[Experience] = Field(default_factory=list)
    projects: List[Project] = Field(default_factory=list)
    skills: List[str] = Field(default_factory=list)
    testimonials: List[Testimonial] = Field(default_factory=list)

class Portfolio(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    theme_id: Optional[int] = None
    
    # Portfolio content
    personal: PersonalInfo = Field(default_factory=PersonalInfo)
    sections: PortfolioSections = Field(default_factory=PortfolioSections)
    
    # Settings
    published: bool = False
    published_url: Optional[str] = None
    custom_domain: Optional[str] = None
    customizations: Dict[str, Any] = Field(default_factory=dict)
    
    # Metadata
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class PortfolioUpdate(BaseModel):
    theme_id: Optional[int] = None
    personal: Optional[PersonalInfo] = None
    sections: Optional[PortfolioSections] = None
    customizations: Optional[Dict[str, Any]] = None

class PortfolioResponse(BaseModel):
    id: str
    user_id: str
    theme_id: Optional[int] = None
    personal: PersonalInfo
    sections: PortfolioSections
    published: bool = False
    published_url: Optional[str] = None
    customizations: Dict[str, Any] = Field(default_factory=dict)
    created_at: datetime
    updated_at: datetime
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }