from pydantic import BaseModel, Field, validator
from typing import List, Optional, Dict
from datetime import datetime, date
import uuid
from enum import Enum

class ReservationStatus(str, Enum):
    pending = "pending"
    confirmed = "confirmed"
    cancelled = "cancelled"

class MenuCategory(str, Enum):
    entrees = "entrees"
    plats = "plats"  
    desserts = "desserts"
    boissons = "boissons"

class GalleryCategory(str, Enum):
    plats = "plats"
    desserts = "desserts"
    entrees = "entrees"
    ambiance = "ambiance"

# Restaurant Models
class Coordinates(BaseModel):
    lat: float
    lng: float

class RestaurantInfo(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    slogan: str
    description: str
    story: str
    address: str
    phone: str
    email: str
    coordinates: Coordinates
    opening_hours: Dict[str, str]
    updated_at: datetime = Field(default_factory=datetime.utcnow)

# Menu Models
class MenuItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    category: MenuCategory
    nom: str
    description: str
    prix: str
    available: bool = True
    order_index: int = 0

class MenuItemCreate(BaseModel):
    category: MenuCategory
    nom: str
    description: str
    prix: str
    available: bool = True
    order_index: int = 0

# Gallery Models  
class GalleryItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    src: str
    alt: str
    category: GalleryCategory
    order_index: int = 0
    visible: bool = True

class GalleryItemCreate(BaseModel):
    src: str
    alt: str
    category: GalleryCategory
    order_index: int = 0
    visible: bool = True

# Reservation Models - Simplified
class ReservationCreate(BaseModel):
    name: str 
    email: str
    phone: Optional[str] = None
    date: date
    time: str
    guests: int
    message: Optional[str] = None

    @validator('name')
    def validate_name(cls, v):
        if not v or len(v.strip()) < 2 or len(v.strip()) > 50:
            raise ValueError('Name must be between 2 and 50 characters')
        return v.strip()

    @validator('email')
    def validate_email(cls, v):
        import re
        if not v or not re.match(r'^[^@]+@[^@]+\.[^@]+$', v):
            raise ValueError('Invalid email format')
        return v

    @validator('date')
    def validate_future_date(cls, v):
        if v < date.today():
            raise ValueError('Reservation date must be in the future')
        return v

    @validator('time')  
    def validate_time_format(cls, v):
        import re
        if not v or not re.match(r'^([01]?[0-9]|2[0-3]):[0-5][0-9]$', v):
            raise ValueError('Invalid time format. Use HH:MM format')
        return v

    @validator('guests')
    def validate_guests(cls, v):
        if not isinstance(v, int) or v < 1 or v > 10:
            raise ValueError('Number of guests must be between 1 and 10')
        return v

class Reservation(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    date: date
    time: str
    guests: int
    message: Optional[str] = None
    status: ReservationStatus = ReservationStatus.pending
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class ReservationResponse(BaseModel):
    success: bool
    message: str
    reservation_id: Optional[str] = None

# Response Models for Frontend
class MenuResponse(BaseModel):
    entrees: List[MenuItem]
    plats: List[MenuItem]
    desserts: List[MenuItem]
    boissons: List[MenuItem]