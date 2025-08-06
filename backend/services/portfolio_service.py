from typing import Optional, Dict, Any
from datetime import datetime
from fastapi import HTTPException, status

from ..database.connection import get_database
from ..models.portfolio import Portfolio, PortfolioUpdate, PortfolioResponse, PersonalInfo, PortfolioSections
from ..services.user_service import UserService

class PortfolioService:
    def __init__(self):
        self.db = get_database()
        self.collection = self.db.portfolios
        self.user_service = UserService()

    async def get_user_portfolio(self, user_id: str) -> Optional[PortfolioResponse]:
        """Get portfolio by user ID"""
        portfolio_data = await self.collection.find_one({"user_id": user_id})
        
        if not portfolio_data:
            # Create default portfolio if doesn't exist
            return await self.create_default_portfolio(user_id)
            
        portfolio = Portfolio(**portfolio_data)
        return PortfolioResponse(**portfolio.dict())

    async def create_default_portfolio(self, user_id: str) -> PortfolioResponse:
        """Create a default portfolio for new user"""
        portfolio = Portfolio(
            user_id=user_id,
            personal=PersonalInfo(),
            sections=PortfolioSections()
        )

        # Insert to database
        portfolio_dict = portfolio.dict(by_alias=True)
        await self.collection.insert_one(portfolio_dict)
        
        # Update user portfolio reference
        await self.user_service.update_user_portfolio_ref(
            user_id, 
            {"id": portfolio.id}
        )
        
        return PortfolioResponse(**portfolio.dict())

    async def update_portfolio(self, user_id: str, update_data: PortfolioUpdate) -> PortfolioResponse:
        """Update user portfolio"""
        # Get existing portfolio
        existing_portfolio = await self.collection.find_one({"user_id": user_id})
        
        if not existing_portfolio:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Portfolio not found"
            )

        # Prepare update fields
        update_fields = {"updated_at": datetime.utcnow()}
        
        if update_data.theme_id is not None:
            update_fields["theme_id"] = update_data.theme_id
            # Update user reference
            await self.user_service.update_user_portfolio_ref(
                user_id, 
                {"theme_id": update_data.theme_id}
            )

        if update_data.personal is not None:
            update_fields["personal"] = update_data.personal.dict()

        if update_data.sections is not None:
            update_fields["sections"] = update_data.sections.dict()

        if update_data.customizations is not None:
            update_fields["customizations"] = update_data.customizations

        # Update portfolio
        await self.collection.update_one(
            {"user_id": user_id},
            {"$set": update_fields}
        )

        # Return updated portfolio
        updated_portfolio = await self.collection.find_one({"user_id": user_id})
        portfolio = Portfolio(**updated_portfolio)
        return PortfolioResponse(**portfolio.dict())

    async def publish_portfolio(self, user_id: str) -> PortfolioResponse:
        """Publish user portfolio"""
        portfolio_data = await self.collection.find_one({"user_id": user_id})
        
        if not portfolio_data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Portfolio not found"
            )

        # Generate published URL
        portfolio_id = portfolio_data["id"]
        published_url = f"/p/{portfolio_id}"

        # Update portfolio
        update_fields = {
            "published": True,
            "published_url": published_url,
            "updated_at": datetime.utcnow()
        }

        await self.collection.update_one(
            {"user_id": user_id},
            {"$set": update_fields}
        )

        # Update user reference
        await self.user_service.update_user_portfolio_ref(
            user_id, 
            {"published": True}
        )

        # Return updated portfolio
        updated_portfolio = await self.collection.find_one({"user_id": user_id})
        portfolio = Portfolio(**updated_portfolio)
        return PortfolioResponse(**portfolio.dict())

    async def get_public_portfolio(self, portfolio_id: str) -> Optional[PortfolioResponse]:
        """Get published portfolio by ID"""
        portfolio_data = await self.collection.find_one({
            "id": portfolio_id,
            "published": True
        })
        
        if not portfolio_data:
            return None
            
        portfolio = Portfolio(**portfolio_data)
        return PortfolioResponse(**portfolio.dict())

    async def get_portfolio_by_id(self, portfolio_id: str) -> Optional[PortfolioResponse]:
        """Get portfolio by ID (for owner access)"""
        portfolio_data = await self.collection.find_one({"id": portfolio_id})
        
        if not portfolio_data:
            return None
            
        portfolio = Portfolio(**portfolio_data)
        return PortfolioResponse(**portfolio.dict())