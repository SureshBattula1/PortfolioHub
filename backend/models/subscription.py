from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class SubscriptionPlan(BaseModel):
    id: str
    name: str
    price: int  # in rupees
    duration: str
    features: List[str]
    popular: bool = False
    original_price: Optional[int] = None

class SubscriptionUpgrade(BaseModel):
    plan_id: str
    payment_method_id: Optional[str] = None

class SubscriptionStatus(BaseModel):
    plan: str = "free"
    status: str = "active"
    expires_at: Optional[datetime] = None
    trial_used: bool = False
    next_billing_date: Optional[datetime] = None
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class PaymentIntent(BaseModel):
    id: str
    amount: int
    currency: str = "INR"
    status: str
    client_secret: str