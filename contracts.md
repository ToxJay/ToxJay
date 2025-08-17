# Restaurant Fado - Backend Integration Contracts

## Overview
This document defines the API contracts and integration plan to connect the Restaurant Fado frontend with a FastAPI backend and MongoDB database.

## Current Mock Data Structure (mock.js)

### 1. Restaurant Information (Static Data)
- Restaurant details, address, phone, email
- Opening hours
- Coordinates for Google Maps
- **Backend Implementation**: Store in config/settings collection

### 2. Menu Data (Static Data) 
- Categories: entrees, plats, desserts, boissons
- Each item: id, nom, description, prix
- **Backend Implementation**: Store in menu_items collection

### 3. Gallery Images (Static Data)
- Image URLs, descriptions, categories
- **Backend Implementation**: Store in gallery collection

### 4. Reservation System (Dynamic Data - Currently Mocked)
- Form data: name, email, phone, date, time, guests, message
- **Backend Implementation**: Store in reservations collection

## API Endpoints to Implement

### 1. Menu Management
```
GET /api/menu
- Returns complete menu structure
- Response: { entrees: [...], plats: [...], desserts: [...], boissons: [...] }

GET /api/menu/{category}
- Returns specific menu category
- Response: Array of menu items
```

### 2. Gallery Management
```
GET /api/gallery
- Returns all gallery images
- Response: Array of gallery items with src, alt, category

GET /api/gallery/{category}
- Returns images by category (plats, desserts, entrees, ambiance)
```

### 3. Restaurant Information
```
GET /api/restaurant/info
- Returns restaurant details, contact info
- Response: Restaurant object with all static information

GET /api/restaurant/hours
- Returns opening hours
- Response: Opening hours object
```

### 4. Reservation System (Main Dynamic Feature)
```
POST /api/reservations
- Creates new reservation
- Request body: { name, email, phone, date, time, guests, message }
- Response: { success: boolean, message: string, reservation_id: string }

GET /api/reservations
- Admin endpoint: Returns all reservations
- Response: Array of reservation objects

GET /api/reservations/{id}
- Returns specific reservation details
- Response: Reservation object
```

## MongoDB Collections

### 1. reservations
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required),
  phone: String (optional),
  date: Date (required),
  time: String (required),
  guests: Number (required),
  message: String (optional),
  status: String (default: "pending"), // pending, confirmed, cancelled
  created_at: Date,
  updated_at: Date
}
```

### 2. menu_items
```javascript
{
  _id: ObjectId,
  category: String, // entrees, plats, desserts, boissons
  nom: String,
  description: String,
  prix: String,
  available: Boolean (default: true),
  order_index: Number // for ordering items
}
```

### 3. gallery
```javascript
{
  _id: ObjectId,
  src: String, // Image URL
  alt: String, // Alt text
  category: String, // plats, desserts, entrees, ambiance
  order_index: Number,
  visible: Boolean (default: true)
}
```

### 4. restaurant_info (Single Document)
```javascript
{
  _id: ObjectId,
  name: String,
  slogan: String,
  description: String,
  story: String,
  address: String,
  phone: String,
  email: String,
  coordinates: { lat: Number, lng: Number },
  opening_hours: Object,
  updated_at: Date
}
```

## Frontend Integration Plan

### 1. Remove Mock Dependencies
- Replace `mockData` imports with API calls
- Replace `mockFunctions` with actual API requests
- Update components to handle loading states

### 2. API Service Layer
Create `/frontend/src/services/api.js`:
- Centralized API calls using axios
- Error handling and loading states
- Environment-based URL configuration

### 3. Updated Components
- **MenuSection.jsx**: Fetch menu data from API
- **GallerySection.jsx**: Fetch gallery images from API  
- **ContactSection.jsx**: Submit reservations to API
- **AboutSection.jsx**: Fetch restaurant info from API

### 4. Error Handling & Loading States
- Add loading spinners during API calls
- Toast notifications for success/error messages
- Graceful fallbacks when API fails

## Implementation Priority

1. **Phase 1**: Restaurant info and static data endpoints
2. **Phase 2**: Reservation system (main functionality)
3. **Phase 3**: Menu management endpoints
4. **Phase 4**: Gallery management endpoints
5. **Phase 5**: Frontend integration and mock removal

## Validation Rules

### Reservation Validation
- Name: Required, 2-50 characters
- Email: Required, valid email format
- Date: Required, future date only
- Time: Required, must be within opening hours
- Guests: Required, 1-10 people
- Phone: Optional, valid format if provided

### Business Rules
- Reservations only during opening hours
- Maximum 10 people per reservation
- Minimum 2 hours advance booking
- Closed on Mondays (as per opening hours)

## Success Criteria
✅ All forms submit successfully to backend
✅ Data persists in MongoDB
✅ Proper error handling and user feedback
✅ No mock data dependencies remaining
✅ Loading states implemented
✅ Reservation confirmations working