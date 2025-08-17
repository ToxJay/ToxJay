from fastapi import FastAPI, APIRouter, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os
import logging
from pathlib import Path
from typing import List, Optional
from datetime import datetime, date

# Import models and database
from models_simple import *
from database import DatabaseManager
from menu_data import ALL_MENU_ITEMS

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create the main app without a prefix
app = FastAPI(title="Restaurant Fado API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Startup event to initialize data
@app.on_event("startup")
async def startup_event():
    """Initialize database with sample data on startup"""
    try:
        # Initialize sample data
        await DatabaseManager.init_sample_data()
        
        # Initialize menu items if they don't exist
        existing_menu = await DatabaseManager.get_all_menu_items()
        total_items = len(existing_menu.entrees + existing_menu.plats + existing_menu.desserts + existing_menu.boissons)
        
        if total_items == 0:
            logger.info("Initializing menu items...")
            for item_data in ALL_MENU_ITEMS:
                await DatabaseManager.create_menu_item(item_data)
            logger.info(f"Initialized {len(ALL_MENU_ITEMS)} menu items")
        else:
            logger.info(f"Menu already initialized with {total_items} items")
        
        logger.info("Restaurant Fado API started successfully")
        
    except Exception as e:
        logger.error(f"Error during startup: {str(e)}")

# Restaurant Information Endpoints
@api_router.get("/restaurant/info", response_model=RestaurantInfo)
async def get_restaurant_info():
    """Get restaurant information"""
    info = await DatabaseManager.get_restaurant_info()
    if not info:
        raise HTTPException(status_code=404, detail="Restaurant information not found")
    return info

@api_router.get("/restaurant/hours")
async def get_opening_hours():
    """Get opening hours"""
    info = await DatabaseManager.get_restaurant_info()
    if not info:
        raise HTTPException(status_code=404, detail="Restaurant information not found")
    return info.opening_hours

# Menu Endpoints
@api_router.get("/menu", response_model=MenuResponse)
async def get_menu():
    """Get complete menu"""
    return await DatabaseManager.get_all_menu_items()

@api_router.get("/menu/{category}")
async def get_menu_category(category: MenuCategory):
    """Get menu items by category"""
    items = await DatabaseManager.get_menu_items_by_category(category)
    return items

# Gallery Endpoints
@api_router.get("/gallery")
async def get_gallery(category: Optional[GalleryCategory] = None):
    """Get gallery images, optionally filtered by category"""
    items = await DatabaseManager.get_gallery_items(category)
    return [item.dict() for item in items]

# Reservation Endpoints
@api_router.post("/reservations", response_model=ReservationResponse)
async def create_reservation(reservation_data: ReservationCreate):
    """Create a new reservation"""
    try:
        # Additional business rule validations
        reservation_date = reservation_data.date
        reservation_time = reservation_data.time
        
        # Check if it's Monday (restaurant is closed)
        if reservation_date.weekday() == 0:  # Monday is 0
            raise HTTPException(
                status_code=400, 
                detail="Nous sommes fermés le lundi. Veuillez choisir un autre jour."
            )
        
        # Validate reservation time against opening hours
        # This is a simplified validation - you could make it more sophisticated
        time_hour = int(reservation_time.split(':')[0])
        time_minute = int(reservation_time.split(':')[1])
        
        # Define valid time ranges (simplified)
        is_lunch_time = (12 <= time_hour <= 14) and reservation_date.weekday() in [5, 6]  # Sat, Sun
        is_dinner_time = (18 <= time_hour <= 22) or (time_hour == 22 and time_minute <= 30)
        
        if not (is_lunch_time or is_dinner_time):
            raise HTTPException(
                status_code=400,
                detail="Heure de réservation non disponible. Consultez nos horaires d'ouverture."
            )
        
        # Create the reservation
        reservation = await DatabaseManager.create_reservation(reservation_data)
        
        return ReservationResponse(
            success=True,
            message=f"Votre réservation a été confirmée pour le {reservation.date.strftime('%d/%m/%Y')} à {reservation.time}. Nous vous contacterons prochainement.",
            reservation_id=reservation.id
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error creating reservation: {str(e)}")
        raise HTTPException(status_code=500, detail="Erreur lors de la création de la réservation")

@api_router.get("/reservations", response_model=List[Reservation])
async def get_all_reservations():
    """Get all reservations (admin endpoint)"""
    return await DatabaseManager.get_reservations()

@api_router.get("/reservations/{reservation_id}", response_model=Reservation)
async def get_reservation(reservation_id: str):
    """Get a specific reservation"""
    reservation = await DatabaseManager.get_reservation_by_id(reservation_id)
    if not reservation:
        raise HTTPException(status_code=404, detail="Réservation introuvable")
    return reservation

@api_router.put("/reservations/{reservation_id}/status")
async def update_reservation_status(reservation_id: str, status: ReservationStatus):
    """Update reservation status (admin endpoint)"""
    success = await DatabaseManager.update_reservation_status(reservation_id, status)
    if not success:
        raise HTTPException(status_code=404, detail="Réservation introuvable")
    return {"message": f"Statut de la réservation mis à jour: {status.value}"}

# Health check endpoint
@api_router.get("/")
async def root():
    return {"message": "Restaurant Fado API - Service en ligne", "timestamp": datetime.utcnow()}

@api_router.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "Restaurant Fado API",
        "timestamp": datetime.utcnow()
    }

# Include the router in the main app
app.include_router(api_router)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    """Cleanup on shutdown"""
    logger.info("Shutting down Restaurant Fado API")
