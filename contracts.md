# API Contracts - Portfolio Platform Backend

## Overview
This document outlines the API contracts for replacing mock data in `/app/frontend/src/data/mock.js` with real backend functionality.

## Current Mock Data Structure

### 1. User Authentication & Management
**Mock Data:** `mockUser` object with subscription and portfolio info
**Frontend Usage:** `AuthContext.js` - login, register, user state management

### 2. Portfolio Themes
**Mock Data:** `portfolioThemes` array (15 themes across 5 categories)
**Frontend Usage:** Theme gallery, portfolio builder theme selection

### 3. Portfolio Data
**Mock Data:** `mockPortfolioData` with personal info, sections, projects, experience
**Frontend Usage:** Portfolio builder form data, preview rendering

### 4. Subscription Plans
**Mock Data:** `subscriptionPlans` array with pricing tiers
**Frontend Usage:** Subscription page, billing management

---

## Backend API Endpoints to Implement

### Authentication Endpoints

#### POST /api/auth/register
```json
Request: {
  "name": "string",
  "email": "string", 
  "password": "string"
}
Response: {
  "success": true,
  "user": {
    "id": "string",
    "name": "string",
    "email": "string",
    "subscription": {
      "plan": "free",
      "expiresAt": "ISO_DATE",
      "trialUsed": false
    },
    "portfolio": {
      "id": "string",
      "themeId": null,
      "published": false
    }
  },
  "token": "jwt_token"
}
```

#### POST /api/auth/login
```json
Request: {
  "email": "string",
  "password": "string"
}
Response: {
  "success": true,
  "user": {...},
  "token": "jwt_token"
}
```

#### GET /api/auth/me
```json
Headers: { "Authorization": "Bearer JWT_TOKEN" }
Response: {
  "success": true,
  "user": {...}
}
```

### Portfolio Theme Endpoints

#### GET /api/themes
```json
Response: {
  "success": true,
  "themes": [
    {
      "id": 1,
      "name": "Creative Studio",
      "category": "creative",
      "description": "Perfect for designers...",
      "color": "#8B5CF6",
      "accent": "#EC4899",
      "image": "url",
      "features": ["Portfolio Gallery", "..."],
      "premium": false
    }
  ]
}
```

#### GET /api/themes/:id
```json
Response: {
  "success": true,
  "theme": {...}
}
```

### Portfolio Management Endpoints

#### GET /api/portfolio
```json
Headers: { "Authorization": "Bearer JWT_TOKEN" }
Response: {
  "success": true,
  "portfolio": {
    "id": "string",
    "userId": "string",
    "themeId": 1,
    "personal": {
      "name": "string",
      "title": "string",
      "bio": "string",
      "email": "string",
      "phone": "string",
      "location": "string",
      "avatar": "url"
    },
    "sections": {
      "about": {
        "title": "About Me",
        "content": "string"
      },
      "experience": [...],
      "projects": [...],
      "skills": [...],
      "testimonials": [...]
    },
    "published": false,
    "customizations": {},
    "createdAt": "ISO_DATE",
    "updatedAt": "ISO_DATE"
  }
}
```

#### PUT /api/portfolio
```json
Headers: { "Authorization": "Bearer JWT_TOKEN" }
Request: {
  "themeId": 1,
  "personal": {...},
  "sections": {...},
  "customizations": {}
}
Response: {
  "success": true,
  "portfolio": {...}
}
```

#### POST /api/portfolio/publish
```json
Headers: { "Authorization": "Bearer JWT_TOKEN" }
Response: {
  "success": true,
  "portfolio": {
    "id": "string",
    "published": true,
    "publishedUrl": "https://domain.com/p/portfolio-id"
  }
}
```

### Public Portfolio Endpoints

#### GET /api/public/portfolio/:portfolioId
```json
Response: {
  "success": true,
  "portfolio": {...},
  "theme": {...}
}
```

### Subscription Management Endpoints

#### GET /api/subscription/plans
```json
Response: {
  "success": true,
  "plans": [
    {
      "id": "monthly",
      "name": "Monthly Plan",
      "price": 150,
      "duration": "1 month",
      "features": [...],
      "popular": false
    }
  ]
}
```

#### POST /api/subscription/upgrade
```json
Headers: { "Authorization": "Bearer JWT_TOKEN" }
Request: {
  "planId": "monthly",
  "paymentMethodId": "string"
}
Response: {
  "success": true,
  "subscription": {...},
  "paymentIntent": {...}
}
```

#### GET /api/subscription/status
```json
Headers: { "Authorization": "Bearer JWT_TOKEN" }
Response: {
  "success": true,
  "subscription": {
    "plan": "monthly",
    "status": "active",
    "expiresAt": "ISO_DATE",
    "trialUsed": true
  }
}
```

### Analytics Endpoints

#### GET /api/analytics/portfolio
```json
Headers: { "Authorization": "Bearer JWT_TOKEN" }
Response: {
  "success": true,
  "analytics": {
    "views": 1247,
    "visitors": 89,
    "shares": 23,
    "growth": 12.5,
    "viewsThisMonth": 150,
    "topCountries": [...],
    "dailyViews": [...]
  }
}
```

---

## Database Models

### User Model
```python
class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    password_hash: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    # Subscription info
    subscription_plan: str = "free"
    subscription_status: str = "active"
    subscription_expires_at: Optional[datetime] = None
    trial_used: bool = False
    
    # Profile
    avatar: Optional[str] = None
    is_verified: bool = False
    last_login: Optional[datetime] = None
```

### Portfolio Model
```python
class Portfolio(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    theme_id: Optional[int] = None
    
    # Personal Information
    personal: dict = {
        "name": "",
        "title": "",
        "bio": "",
        "email": "",
        "phone": "",
        "location": "",
        "avatar": ""
    }
    
    # Portfolio Sections
    sections: dict = {
        "about": {"title": "About Me", "content": ""},
        "experience": [],
        "projects": [],
        "skills": [],
        "testimonials": []
    }
    
    # Settings
    published: bool = False
    published_url: Optional[str] = None
    custom_domain: Optional[str] = None
    customizations: dict = {}
    
    # Metadata
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
```

### Theme Model
```python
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
```

### Analytics Model
```python
class PortfolioView(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    portfolio_id: str
    visitor_id: str  # Anonymous visitor tracking
    ip_address: str
    user_agent: str
    country: Optional[str] = None
    referrer: Optional[str] = None
    viewed_at: datetime = Field(default_factory=datetime.utcnow)
```

---

## Frontend Integration Points

### 1. AuthContext.js Updates
- Replace mock login/register with API calls to `/api/auth/login` and `/api/auth/register`
- Add JWT token management and storage
- Update user state management to fetch from `/api/auth/me`

### 2. Theme Gallery Integration
- Replace `portfolioThemes` import with API call to `/api/themes`
- Add loading states and error handling
- Implement theme filtering and search on backend

### 3. Portfolio Builder Integration
- Replace mock portfolio data with API calls to `/api/portfolio`
- Implement autosave functionality with PUT `/api/portfolio`
- Add real-time preview updates

### 4. Dashboard Analytics
- Replace mock stats with real data from `/api/analytics/portfolio`
- Add charts and visualizations for analytics data

### 5. Subscription Management
- Replace mock subscription data with API calls to `/api/subscription/*`
- Integrate payment gateway (Razorpay) for Indian market
- Handle subscription status and feature access

---

## Implementation Priority

1. **Phase 1**: Authentication system with JWT
2. **Phase 2**: Portfolio CRUD operations
3. **Phase 3**: Theme management and public portfolio viewing
4. **Phase 4**: Subscription management with payment integration
5. **Phase 5**: Analytics and dashboard features

---

## Security Considerations

- JWT tokens for authentication
- Password hashing with bcrypt
- Input validation and sanitization
- Rate limiting on API endpoints
- CORS configuration
- Portfolio privacy settings
- SQL injection prevention (using MongoDB ODM)

---

## Performance Optimizations

- Database indexing on frequently queried fields
- Image optimization and CDN integration
- API response caching for themes and public portfolios
- Pagination for large datasets
- Connection pooling for database