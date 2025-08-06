from typing import Optional
from datetime import datetime, timedelta
from bson import ObjectId
from fastapi import HTTPException, status

from ..database.connection import get_database
from ..models.user import User, UserCreate, UserLogin, UserResponse, UserSubscription, UserPortfolioRef
from ..utils.auth import hash_password, verify_password, create_access_token

class UserService:
    def __init__(self):
        self.db = get_database()
        self.collection = self.db.users

    async def create_user(self, user_data: UserCreate) -> dict:
        """Create a new user"""
        # Check if user already exists
        existing_user = await self.collection.find_one({"email": user_data.email})
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )

        # Create user object
        user = User(
            name=user_data.name,
            email=user_data.email,
            password_hash=hash_password(user_data.password),
            subscription=UserSubscription(
                expires_at=datetime.utcnow() + timedelta(days=3)  # 3-day free trial
            ),
            portfolio=UserPortfolioRef()
        )

        # Insert user to database
        user_dict = user.dict(by_alias=True)
        result = await self.collection.insert_one(user_dict)
        
        # Create access token
        access_token = create_access_token(data={"sub": user.id})
        
        user_response = UserResponse(**user.dict())
        
        return {
            "success": True,
            "user": user_response.dict(),
            "token": access_token
        }

    async def authenticate_user(self, login_data: UserLogin) -> dict:
        """Authenticate user login"""
        user_data = await self.collection.find_one({"email": login_data.email})
        
        if not user_data or not verify_password(login_data.password, user_data["password_hash"]):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect email or password"
            )

        # Update last login
        await self.collection.update_one(
            {"_id": user_data["_id"]},
            {"$set": {"last_login": datetime.utcnow()}}
        )

        # Create access token
        access_token = create_access_token(data={"sub": user_data["id"]})
        
        # Convert to User model for response
        user = User(**user_data)
        user_response = UserResponse(**user.dict())
        
        return {
            "success": True,
            "user": user_response.dict(),
            "token": access_token
        }

    async def get_user_by_id(self, user_id: str) -> Optional[UserResponse]:
        """Get user by ID"""
        user_data = await self.collection.find_one({"id": user_id})
        
        if not user_data:
            return None
            
        user = User(**user_data)
        return UserResponse(**user.dict())

    async def update_user_subscription(self, user_id: str, plan_id: str) -> UserResponse:
        """Update user subscription"""
        # Calculate expiration date based on plan
        plan_durations = {
            "monthly": 30,
            "sixmonth": 180,
            "yearly": 365
        }
        
        days = plan_durations.get(plan_id, 30)
        expires_at = datetime.utcnow() + timedelta(days=days)
        
        # Update subscription
        update_data = {
            "subscription.plan": plan_id,
            "subscription.expires_at": expires_at,
            "subscription.trial_used": True,
            "updated_at": datetime.utcnow()
        }
        
        await self.collection.update_one(
            {"id": user_id},
            {"$set": update_data}
        )
        
        # Return updated user
        user_data = await self.collection.find_one({"id": user_id})
        user = User(**user_data)
        return UserResponse(**user.dict())

    async def update_user_portfolio_ref(self, user_id: str, portfolio_data: dict) -> UserResponse:
        """Update user portfolio reference"""
        update_data = {}
        
        if "id" in portfolio_data:
            update_data["portfolio.id"] = portfolio_data["id"]
        if "theme_id" in portfolio_data:
            update_data["portfolio.theme_id"] = portfolio_data["theme_id"]
        if "published" in portfolio_data:
            update_data["portfolio.published"] = portfolio_data["published"]
            
        update_data["updated_at"] = datetime.utcnow()
        
        await self.collection.update_one(
            {"id": user_id},
            {"$set": update_data}
        )
        
        # Return updated user
        user_data = await self.collection.find_one({"id": user_id})
        user = User(**user_data)
        return UserResponse(**user.dict())