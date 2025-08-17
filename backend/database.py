from motor.motor_asyncio import AsyncIOMotorClient
from typing import List, Optional, Dict, Any
import os
from pathlib import Path
from dotenv import load_dotenv
from models_simple import *
from datetime import datetime, date
import logging

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

logger = logging.getLogger(__name__)

# Database connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Collections
reservations_collection = db.reservations
menu_items_collection = db.menu_items
gallery_collection = db.gallery
restaurant_info_collection = db.restaurant_info

class DatabaseManager:
    
    # Reservation operations
    @staticmethod
    async def create_reservation(reservation_data: ReservationCreate) -> Reservation:
        reservation = Reservation(**reservation_data.dict())
        # Convert date objects to strings for MongoDB storage
        reservation_dict = reservation.dict()
        reservation_dict['date'] = reservation.date.isoformat()
        await reservations_collection.insert_one(reservation_dict)
        logger.info(f"Created reservation {reservation.id} for {reservation.name}")
        return reservation

    @staticmethod
    async def get_reservations() -> List[Reservation]:
        cursor = reservations_collection.find().sort("created_at", -1)
        reservations = []
        async for document in cursor:
            # Convert date string back to date object if needed
            if isinstance(document.get('date'), str):
                from datetime import datetime
                document['date'] = datetime.fromisoformat(document['date']).date()
            reservations.append(Reservation(**document))
        return reservations

    @staticmethod
    async def get_reservation_by_id(reservation_id: str) -> Optional[Reservation]:
        document = await reservations_collection.find_one({"id": reservation_id})
        if document:
            # Convert date string back to date object if needed
            if isinstance(document.get('date'), str):
                from datetime import datetime
                document['date'] = datetime.fromisoformat(document['date']).date()
            return Reservation(**document)
        return None

    @staticmethod
    async def update_reservation_status(reservation_id: str, status: ReservationStatus) -> bool:
        result = await reservations_collection.update_one(
            {"id": reservation_id},
            {"$set": {"status": status.value, "updated_at": datetime.utcnow()}}
        )
        return result.modified_count > 0

    # Menu operations
    @staticmethod
    async def get_menu_items_by_category(category: MenuCategory) -> List[MenuItem]:
        cursor = menu_items_collection.find(
            {"category": category.value, "available": True}
        ).sort("order_index", 1)
        items = []
        async for document in cursor:
            items.append(MenuItem(**document))
        return items

    @staticmethod
    async def get_all_menu_items() -> MenuResponse:
        entrees = await DatabaseManager.get_menu_items_by_category(MenuCategory.entrees)
        plats = await DatabaseManager.get_menu_items_by_category(MenuCategory.plats)
        desserts = await DatabaseManager.get_menu_items_by_category(MenuCategory.desserts)
        boissons = await DatabaseManager.get_menu_items_by_category(MenuCategory.boissons)
        
        return MenuResponse(
            entrees=entrees,
            plats=plats,
            desserts=desserts,
            boissons=boissons
        )

    @staticmethod
    async def create_menu_item(item_data: MenuItemCreate) -> MenuItem:
        item = MenuItem(**item_data.dict())
        await menu_items_collection.insert_one(item.dict())
        logger.info(f"Created menu item {item.id}: {item.nom}")
        return item

    # Gallery operations
    @staticmethod
    async def get_gallery_items(category: Optional[GalleryCategory] = None) -> List[GalleryItem]:
        filter_query = {"visible": True}
        if category:
            filter_query["category"] = category.value
            
        cursor = gallery_collection.find(filter_query).sort("order_index", 1)
        items = []
        async for document in cursor:
            items.append(GalleryItem(**document))
        return items

    @staticmethod
    async def create_gallery_item(item_data: GalleryItemCreate) -> GalleryItem:
        item = GalleryItem(**item_data.dict())
        await gallery_collection.insert_one(item.dict())
        logger.info(f"Created gallery item {item.id}")
        return item

    # Restaurant info operations
    @staticmethod
    async def get_restaurant_info() -> Optional[RestaurantInfo]:
        document = await restaurant_info_collection.find_one()
        if document:
            return RestaurantInfo(**document)
        return None

    @staticmethod
    async def create_restaurant_info(info_data: RestaurantInfo) -> RestaurantInfo:
        await restaurant_info_collection.insert_one(info_data.dict())
        logger.info(f"Created restaurant info: {info_data.name}")
        return info_data

    @staticmethod
    async def update_restaurant_info(info_data: RestaurantInfo) -> bool:
        info_data.updated_at = datetime.utcnow()
        result = await restaurant_info_collection.replace_one(
            {},  # Replace the first (and only) document
            info_data.dict(),
            upsert=True
        )
        return result.modified_count > 0 or result.upserted_id is not None

    # Data initialization
    @staticmethod
    async def init_sample_data():
        """Initialize database with sample data if empty"""
        
        # Check if data already exists
        restaurant_exists = await restaurant_info_collection.count_documents({}) > 0
        menu_exists = await menu_items_collection.count_documents({}) > 0
        gallery_exists = await gallery_collection.count_documents({}) > 0
        
        if restaurant_exists and menu_exists and gallery_exists:
            logger.info("Sample data already exists, skipping initialization")
            return

        logger.info("Initializing sample data...")
        
        # Initialize restaurant info
        if not restaurant_exists:
            restaurant_data = RestaurantInfo(
                name="Restaurant Fado",
                slogan="Le goût authentique du Portugal à Pétange",
                description="Bienvenue chez Restaurant Fado, où la tradition culinaire portugaise rencontre la chaleur de l'hospitalité luxembourgeoise. Situés au cœur de Pétange, nous vous invitons à découvrir les saveurs authentiques du Portugal dans une ambiance conviviale et familiale.",
                story="Fondé par la famille Silva en 2015, Restaurant Fado puise ses racines dans la tradition gastronomique portugaise transmise de génération en génération. Chaque plat est préparé avec amour selon des recettes familiales authentiques, utilisant des ingrédients frais importés directement du Portugal.",
                address="12 Avenue de la Gare, 4940 Pétange, Luxembourg",
                phone="+352 50 12 34",
                email="contact@restaurantfado.lu",
                coordinates=Coordinates(lat=49.5531, lng=5.8778),
                opening_hours={
                    "lundi": "Fermé",
                    "mardi": "18:00 - 22:00",
                    "mercredi": "18:00 - 22:00",
                    "jeudi": "18:00 - 22:00",
                    "vendredi": "18:00 - 22:30",
                    "samedi": "12:00 - 14:00, 18:00 - 22:30",
                    "dimanche": "12:00 - 14:00, 18:00 - 22:00"
                }
            )
            await DatabaseManager.create_restaurant_info(restaurant_data)

        # Initialize gallery items
        if not gallery_exists:
            gallery_items = [
                GalleryItemCreate(
                    src="https://images.unsplash.com/photo-1591107576521-87091dc07797",
                    alt="Pastéis de Nata traditionnels",
                    category=GalleryCategory.desserts,
                    order_index=1
                ),
                GalleryItemCreate(
                    src="https://images.unsplash.com/photo-1656937969203-0e13eb484b86",
                    alt="Plat traditionnel portugais en cataplana",
                    category=GalleryCategory.plats,
                    order_index=2
                ),
                GalleryItemCreate(
                    src="https://images.unsplash.com/photo-1448043552756-e747b7a2b2b8",
                    alt="Fruits de mer à la portugaise",
                    category=GalleryCategory.plats,
                    order_index=3
                ),
                GalleryItemCreate(
                    src="https://images.pexels.com/photos/960840/pexels-photo-960840.jpeg",
                    alt="Plateau de spécialités portugaises",
                    category=GalleryCategory.entrees,
                    order_index=4
                ),
                GalleryItemCreate(
                    src="https://images.unsplash.com/photo-1536664607464-9a9419341c4d",
                    alt="Ambiance chaleureuse du restaurant",
                    category=GalleryCategory.ambiance,
                    order_index=5
                ),
                GalleryItemCreate(
                    src="https://images.pexels.com/photos/331991/pexels-photo-331991.jpeg",
                    alt="Intérieur du restaurant Fado",
                    category=GalleryCategory.ambiance,
                    order_index=6
                )
            ]
            
            for item_data in gallery_items:
                await DatabaseManager.create_gallery_item(item_data)

        logger.info("Sample data initialization completed")