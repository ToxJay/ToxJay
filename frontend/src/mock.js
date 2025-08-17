// Mock data for Restaurant Fado
export const mockData = {
  // Restaurant Info
  restaurant: {
    name: "Restaurant Fado",
    slogan: "Le goût authentique du Portugal à Pétange",
    description: "Bienvenue chez Restaurant Fado, où la tradition culinaire portugaise rencontre la chaleur de l'hospitalité luxembourgeoise. Situés au cœur de Pétange, nous vous invitons à découvrir les saveurs authentiques du Portugal dans une ambiance conviviale et familiale.",
    story: "Fondé par la famille Silva en 2015, Restaurant Fado puise ses racines dans la tradition gastronomique portugaise transmise de génération en génération. Chaque plat est préparé avec amour selon des recettes familiales authentiques, utilisant des ingrédients frais importés directement du Portugal.",
    address: "12 Avenue de la Gare, 4940 Pétange, Luxembourg",
    phone: "+352 50 12 34",
    email: "contact@restaurantfado.lu",
    coordinates: { lat: 49.5531, lng: 5.8778 }
  },
  
  // Opening Hours
  openingHours: {
    lundi: "Fermé",
    mardi: "18:00 - 22:00",
    mercredi: "18:00 - 22:00", 
    jeudi: "18:00 - 22:00",
    vendredi: "18:00 - 22:30",
    samedi: "12:00 - 14:00, 18:00 - 22:30",
    dimanche: "12:00 - 14:00, 18:00 - 22:00"
  },

  // Menu
  menu: {
    entrees: [
      {
        id: 1,
        nom: "Pastéis de Bacalhau",
        description: "Beignets de morue traditionnels, servis avec une sauce à l'ail",
        prix: "8.50€"
      },
      {
        id: 2,
        nom: "Chouriço Assado",
        description: "Chorizo grillé flambé à l'aguardente, accompagné de pain de maïs",
        prix: "9.00€"
      },
      {
        id: 3,
        nom: "Queijo da Serra",
        description: "Fromage portugais artisanal servi avec du miel et des noix",
        prix: "12.00€"
      },
      {
        id: 4,
        nom: "Caldinho Verde",
        description: "Soupe traditionnelle aux choux et chorizo",
        prix: "6.50€"
      }
    ],
    plats: [
      {
        id: 1,
        nom: "Bacalhau à Brás",
        description: "Morue émincée aux pommes de terre pailles, oignons et œufs brouillés",
        prix: "18.50€"
      },
      {
        id: 2,
        nom: "Francesinha",
        description: "Sandwich traditionnel de Porto avec linguiça, jambon, steak et fromage, sauce secrète",
        prix: "16.00€"
      },
      {
        id: 3,
        nom: "Cataplana de Marisco",
        description: "Fruits de mer dans notre cataplana traditionnelle avec riz de tomate",
        prix: "28.00€"
      },
      {
        id: 4,
        nom: "Cozido à Portuguesa",
        description: "Pot-au-feu portugais avec viandes, saucisses et légumes de saison",
        prix: "22.00€"
      },
      {
        id: 5,
        nom: "Polvo à Lagareiro",
        description: "Poulpe grillé à l'huile d'olive, ail et pommes de terre au four",
        prix: "24.00€"
      },
      {
        id: 6,
        nom: "Arroz de Pato",
        description: "Riz au canard confît avec chorizo et gratine au four",
        prix: "19.50€"
      }
    ],
    desserts: [
      {
        id: 1,
        nom: "Pastéis de Nata",
        description: "Fameux petits flans à la crème pâtissière et cannelle (6 pièces)",
        prix: "7.50€"
      },
      {
        id: 2,
        nom: "Pudim Flan",
        description: "Crème caramel portugaise traditionnelle",
        prix: "6.00€"
      },
      {
        id: 3,
        nom: "Bolo de Arroz",
        description: "Gâteau de riz moelleux aux parfums de citron et vanille",
        prix: "5.50€"
      },
      {
        id: 4,
        nom: "Serradura",
        description: "Dessert aux biscuits Maria et chantilly, spécialité de Macao",
        prix: "6.50€"
      }
    ],
    boissons: [
      {
        categorie: "Vins Portugais",
        items: [
          { nom: "Vinho Verde", description: "Vin blanc léger du Minho", prix: "4.50€/verre, 22€/bouteille" },
          { nom: "Douro Tinto", description: "Vin rouge corsé de la vallée du Douro", prix: "5.00€/verre, 28€/bouteille" },
          { nom: "Porto Vintage", description: "Porto millésimé, digestif traditionnel", prix: "8.00€/verre" }
        ]
      },
      {
        categorie: "Bières",
        items: [
          { nom: "Sagres", description: "Bière blonde portugaise", prix: "3.50€" },
          { nom: "Super Bock", description: "Bière portugaise premium", prix: "3.80€" },
          { nom: "Cristal", description: "Bière blonde artisanale", prix: "4.00€" }
        ]
      },
      {
        categorie: "Digestifs",
        items: [
          { nom: "Aguardente Velha", description: "Eau-de-vie vieillie portugaise", prix: "6.50€" },
          { nom: "Licor Beirão", description: "Liqueur aux herbes traditionnelle", prix: "5.50€" },
          { nom: "Ginjinha", description: "Liqueur de cerise de Lisbonne", prix: "4.50€" }
        ]
      }
    ]
  },

  // Gallery Images
  gallery: [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1591107576521-87091dc07797",
      alt: "Pastéis de Nata traditionnels",
      category: "desserts"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1656937969203-0e13eb484b86",
      alt: "Plat traditionnel portugais en cataplana",
      category: "plats"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1448043552756-e747b7a2b2b8",
      alt: "Fruits de mer à la portugaise",
      category: "plats"
    },
    {
      id: 4,
      src: "https://images.pexels.com/photos/960840/pexels-photo-960840.jpeg",
      alt: "Plateau de spécialités portugaises",
      category: "entrees"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1536664607464-9a9419341c4d",
      alt: "Ambiance chaleureuse du restaurant",
      category: "ambiance"
    },
    {
      id: 6,
      src: "https://images.pexels.com/photos/331991/pexels-photo-331991.jpeg",
      alt: "Intérieur du restaurant Fado",
      category: "ambiance"
    }
  ]
};

// Mock functions for form submissions
export const mockFunctions = {
  submitReservation: async (reservationData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Reservation submitted:', reservationData);
    return { success: true, message: 'Votre réservation a été enregistrée avec succès!' };
  }
};