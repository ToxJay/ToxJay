from models_simple import MenuItemCreate, MenuCategory

# Sample menu data for initialization
SAMPLE_MENU_ITEMS = [
    # Entrées
    MenuItemCreate(
        category=MenuCategory.entrees,
        nom="Pastéis de Bacalhau",
        description="Beignets de morue traditionnels, servis avec une sauce à l'ail",
        prix="8.50€",
        order_index=1
    ),
    MenuItemCreate(
        category=MenuCategory.entrees,
        nom="Chouriço Assado",
        description="Chorizo grillé flambé à l'aguardente, accompagné de pain de maïs",
        prix="9.00€",
        order_index=2
    ),
    MenuItemCreate(
        category=MenuCategory.entrees,
        nom="Queijo da Serra",
        description="Fromage portugais artisanal servi avec du miel et des noix",
        prix="12.00€",
        order_index=3
    ),
    MenuItemCreate(
        category=MenuCategory.entrees,
        nom="Caldinho Verde",
        description="Soupe traditionnelle aux choux et chorizo",
        prix="6.50€",
        order_index=4
    ),
    
    # Plats
    MenuItemCreate(
        category=MenuCategory.plats,
        nom="Bacalhau à Brás",
        description="Morue émincée aux pommes de terre pailles, oignons et œufs brouillés",
        prix="18.50€",
        order_index=1
    ),
    MenuItemCreate(
        category=MenuCategory.plats,
        nom="Francesinha",
        description="Sandwich traditionnel de Porto avec linguiça, jambon, steak et fromage, sauce secrète",
        prix="16.00€",
        order_index=2
    ),
    MenuItemCreate(
        category=MenuCategory.plats,
        nom="Cataplana de Marisco",
        description="Fruits de mer dans notre cataplana traditionnelle avec riz de tomate",
        prix="28.00€",
        order_index=3
    ),
    MenuItemCreate(
        category=MenuCategory.plats,
        nom="Cozido à Portuguesa",
        description="Pot-au-feu portugais avec viandes, saucisses et légumes de saison",
        prix="22.00€",
        order_index=4
    ),
    MenuItemCreate(
        category=MenuCategory.plats,
        nom="Polvo à Lagareiro",
        description="Poulpe grillé à l'huile d'olive, ail et pommes de terre au four",
        prix="24.00€",
        order_index=5
    ),
    MenuItemCreate(
        category=MenuCategory.plats,
        nom="Arroz de Pato",
        description="Riz au canard confît avec chorizo et gratine au four",
        prix="19.50€",
        order_index=6
    ),
    
    # Desserts
    MenuItemCreate(
        category=MenuCategory.desserts,
        nom="Pastéis de Nata",
        description="Fameux petits flans à la crème pâtissière et cannelle (6 pièces)",
        prix="7.50€",
        order_index=1
    ),
    MenuItemCreate(
        category=MenuCategory.desserts,
        nom="Pudim Flan",
        description="Crème caramel portugaise traditionnelle",
        prix="6.00€",
        order_index=2
    ),
    MenuItemCreate(
        category=MenuCategory.desserts,
        nom="Bolo de Arroz",
        description="Gâteau de riz moelleux aux parfums de citron et vanille",
        prix="5.50€",
        order_index=3
    ),
    MenuItemCreate(
        category=MenuCategory.desserts,
        nom="Serradura",
        description="Dessert aux biscuits Maria et chantilly, spécialité de Macao",
        prix="6.50€",
        order_index=4
    ),
]

# Boissons data - stored as regular menu items but with special structure
SAMPLE_BOISSONS = [
    MenuItemCreate(
        category=MenuCategory.boissons,
        nom="Vinho Verde",
        description="Vin blanc léger du Minho - 4.50€/verre, 22€/bouteille",
        prix="4.50€/verre",
        order_index=1
    ),
    MenuItemCreate(
        category=MenuCategory.boissons,
        nom="Douro Tinto",
        description="Vin rouge corsé de la vallée du Douro - 5.00€/verre, 28€/bouteille",
        prix="5.00€/verre",
        order_index=2
    ),
    MenuItemCreate(
        category=MenuCategory.boissons,
        nom="Porto Vintage",
        description="Porto millésimé, digestif traditionnel",
        prix="8.00€/verre",
        order_index=3
    ),
    MenuItemCreate(
        category=MenuCategory.boissons,
        nom="Sagres",
        description="Bière blonde portugaise",
        prix="3.50€",
        order_index=11
    ),
    MenuItemCreate(
        category=MenuCategory.boissons,
        nom="Super Bock",
        description="Bière portugaise premium",
        prix="3.80€",
        order_index=12
    ),
    MenuItemCreate(
        category=MenuCategory.boissons,
        nom="Cristal",
        description="Bière blonde artisanale",
        prix="4.00€",
        order_index=13
    ),
    MenuItemCreate(
        category=MenuCategory.boissons,
        nom="Aguardente Velha",
        description="Eau-de-vie vieillie portugaise",
        prix="6.50€",
        order_index=21
    ),
    MenuItemCreate(
        category=MenuCategory.boissons,
        nom="Licor Beirão",
        description="Liqueur aux herbes traditionnelle",
        prix="5.50€",
        order_index=22
    ),
    MenuItemCreate(
        category=MenuCategory.boissons,
        nom="Ginjinha",
        description="Liqueur de cerise de Lisbonne",
        prix="4.50€",
        order_index=23
    ),
]

ALL_MENU_ITEMS = SAMPLE_MENU_ITEMS + SAMPLE_BOISSONS