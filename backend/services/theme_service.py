from typing import List, Optional
from ..models.theme import Theme, ThemeResponse

class ThemeService:
    def __init__(self):
        # Mock data for themes - in a real app this would come from database
        self.themes_data = [
            # Creative Themes
            {
                "id": 1,
                "name": "Creative Studio",
                "category": "creative",
                "description": "Perfect for designers, artists, and creative professionals",
                "color": "#8B5CF6",
                "accent": "#EC4899",
                "image": "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
                "features": ["Portfolio Gallery", "Client Testimonials", "Creative Showcase"],
                "premium": False
            },
            {
                "id": 2,
                "name": "Photographer Pro",
                "category": "creative",
                "description": "Stunning galleries for photographers and visual artists",
                "color": "#06D6A0",
                "accent": "#FF6B6B",
                "image": "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=400&h=300&fit=crop",
                "features": ["Image Galleries", "Client Booking", "Print Store"],
                "premium": True
            },
            {
                "id": 3,
                "name": "Artist Showcase",
                "category": "creative",
                "description": "Elegant display for fine artists and illustrators",
                "color": "#FF6B6B",
                "accent": "#8B5CF6",
                "image": "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop",
                "features": ["Artwork Gallery", "Exhibition History", "Commission Info"],
                "premium": True
            },
            # Professional Themes
            {
                "id": 4,
                "name": "Legal Expert",
                "category": "professional",
                "description": "Professional presence for lawyers and legal professionals",
                "color": "#1E3A8A",
                "accent": "#F59E0B",
                "image": "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop",
                "features": ["Case Studies", "Professional Bio", "Contact Forms"],
                "premium": False
            },
            {
                "id": 5,
                "name": "Medical Professional",
                "category": "professional",
                "description": "Clean, trustworthy design for healthcare professionals",
                "color": "#059669",
                "accent": "#1E3A8A",
                "image": "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop",
                "features": ["Credentials Display", "Patient Testimonials", "Appointment Booking"],
                "premium": True
            },
            {
                "id": 6,
                "name": "Consultant Elite",
                "category": "professional",
                "description": "Sophisticated layout for business consultants",
                "color": "#374151",
                "accent": "#3B82F6",
                "image": "https://images.unsplash.com/photo-1664575602276-acd073f104c1?w=400&h=300&fit=crop",
                "features": ["Service Packages", "Success Stories", "Strategy Blog"],
                "premium": True
            },
            # Business Themes
            {
                "id": 7,
                "name": "Executive Profile",
                "category": "business",
                "description": "Premium design for C-level executives and entrepreneurs",
                "color": "#3B82F6",
                "accent": "#F59E0B",
                "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
                "features": ["Leadership Bio", "Company Portfolio", "Media Coverage"],
                "premium": True
            },
            {
                "id": 8,
                "name": "Startup Founder",
                "category": "business",
                "description": "Dynamic showcase for startup founders and innovators",
                "color": "#059669",
                "accent": "#EC4899",
                "image": "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&h=300&fit=crop",
                "features": ["Startup Journey", "Investor Relations", "Team Showcase"],
                "premium": False
            },
            {
                "id": 9,
                "name": "Corporate Leader",
                "category": "business",
                "description": "Formal presentation for corporate professionals",
                "color": "#1E40AF",
                "accent": "#6B7280",
                "image": "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop",
                "features": ["Professional Timeline", "Board Positions", "Industry Recognition"],
                "premium": True
            },
            # Technical Themes
            {
                "id": 10,
                "name": "Developer Hub",
                "category": "technical",
                "description": "Code-focused portfolio for software developers",
                "color": "#1E40AF",
                "accent": "#0891B2",
                "image": "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop",
                "features": ["Code Repositories", "Technical Blog", "Project Demos"],
                "premium": False
            },
            {
                "id": 11,
                "name": "Engineer Pro",
                "category": "technical",
                "description": "Technical showcase for engineers and architects",
                "color": "#0891B2",
                "accent": "#EA580C",
                "image": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop",
                "features": ["Project Portfolio", "Technical Skills", "Certifications"],
                "premium": True
            },
            {
                "id": 12,
                "name": "Data Scientist",
                "category": "technical",
                "description": "Analytics-focused design for data professionals",
                "color": "#EA580C",
                "accent": "#1E40AF",
                "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
                "features": ["Data Visualizations", "Research Papers", "ML Models"],
                "premium": True
            },
            # Entertainment Themes
            {
                "id": 13,
                "name": "Actor Spotlight",
                "category": "entertainment",
                "description": "Dramatic presentation for actors and performers",
                "color": "#EC4899",
                "accent": "#3B82F6",
                "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
                "features": ["Headshot Gallery", "Performance Reel", "Casting Info"],
                "premium": True
            },
            {
                "id": 14,
                "name": "Musician Stage",
                "category": "entertainment",
                "description": "Audio-visual showcase for musicians and artists",
                "color": "#3B82F6",
                "accent": "#84CC16",
                "image": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
                "features": ["Music Player", "Concert Schedule", "Merchandise Store"],
                "premium": False
            },
            {
                "id": 15,
                "name": "Influencer Hub",
                "category": "entertainment",
                "description": "Social media focused design for content creators",
                "color": "#84CC16",
                "accent": "#EC4899",
                "image": "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop",
                "features": ["Social Feeds", "Brand Partnerships", "Content Calendar"],
                "premium": True
            }
        ]

    async def get_all_themes(self) -> List[ThemeResponse]:
        """Get all themes"""
        return [ThemeResponse(**theme) for theme in self.themes_data]

    async def get_theme_by_id(self, theme_id: int) -> Optional[ThemeResponse]:
        """Get theme by ID"""
        theme_data = next((t for t in self.themes_data if t["id"] == theme_id), None)
        if theme_data:
            return ThemeResponse(**theme_data)
        return None

    async def get_themes_by_category(self, category: str) -> List[ThemeResponse]:
        """Get themes by category"""
        filtered_themes = [t for t in self.themes_data if t["category"] == category]
        return [ThemeResponse(**theme) for theme in filtered_themes]

    async def get_free_themes(self) -> List[ThemeResponse]:
        """Get free themes only"""
        free_themes = [t for t in self.themes_data if not t["premium"]]
        return [ThemeResponse(**theme) for theme in free_themes]

    async def get_premium_themes(self) -> List[ThemeResponse]:
        """Get premium themes only"""
        premium_themes = [t for t in self.themes_data if t["premium"]]
        return [ThemeResponse(**theme) for theme in premium_themes]