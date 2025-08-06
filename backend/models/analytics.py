from pydantic import BaseModel, Field
from typing import Optional, List, Dict
from datetime import datetime
import uuid

class PortfolioView(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    portfolio_id: str
    visitor_id: str  # Anonymous visitor tracking
    ip_address: str
    user_agent: str
    country: Optional[str] = None
    referrer: Optional[str] = None
    viewed_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class AnalyticsResponse(BaseModel):
    views: int
    visitors: int
    shares: int
    growth: float
    views_this_month: int
    top_countries: List[Dict[str, int]]
    daily_views: List[Dict[str, int]]

class DailyView(BaseModel):
    date: str
    views: int