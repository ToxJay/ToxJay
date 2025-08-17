import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Utensils, Wine, Coffee, Soup, Loader } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import API from '../services/api';

const MenuSection = () => {
  const { toast } = useToast();
  const [activeCategory, setActiveCategory] = useState('entrees');
  const [menuData, setMenuData] = useState(null);
  const [loading, setLoading] = useState(true);

  const categoryIcons = {
    entrees: <Soup className="w-5 h-5" />,
    plats: <Utensils className="w-5 h-5" />,
    desserts: <Coffee className="w-5 h-5" />,
    boissons: <Wine className="w-5 h-5" />
  };

  const categoryLabels = {
    entrees: 'Entrées',
    plats: 'Plats Principaux', 
    desserts: 'Desserts',
    boissons: 'Boissons'
  };

  // Fetch menu data from API
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        const data = await API.menu.getMenu();
        setMenuData(data);
      } catch (error) {
        console.error('Error fetching menu:', error);
        toast({
          title: "Erreur de chargement",
          description: "Impossible de charger le menu. Veuillez réessayer.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [toast]);

  if (loading) {
    return (
      <section id="menu" className="py-20 bg-gradient-to-br from-red-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Loader className="animate-spin mx-auto mb-4 w-8 h-8 text-red-600" />
            <p className="text-gray-600">Chargement du menu...</p>
          </div>
        </div>
      </section>
    );
  }

  if (!menuData) {
    return (
      <section id="menu" className="py-20 bg-gradient-to-br from-red-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-600">Menu non disponible pour le moment.</p>
          </div>
        </div>
      </section>
    );
  }

  const MenuCard = ({ item, showCategory = false }) => (
    <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/90 backdrop-blur-sm hover:bg-white h-full">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h4 className="font-semibold text-gray-900 group-hover:text-red-600 transition-colors text-lg">
            {item.nom}
          </h4>
          <Badge variant="secondary" className="bg-red-100 text-red-700 hover:bg-red-200 font-semibold">
            {item.prix}
          </Badge>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed">
          {item.description}
        </p>
        {showCategory && item.category && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <Badge variant="outline" className="text-xs">
              {categoryLabels[item.category]}
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );

  const DrinkCategory = ({ items }) => {
    // Group drinks by type for better display
    const vins = items.filter(item => item.ordre_index <= 10);
    const bieres = items.filter(item => item.order_index >= 11 && item.order_index <= 20);
    const digestifs = items.filter(item => item.order_index >= 21);

    const categories = [
      { title: "Vins Portugais", items: vins, icon: <Wine className="w-5 h-5 mr-2 text-red-600" /> },
      { title: "Bières", items: bieres, icon: <Wine className="w-5 h-5 mr-2 text-blue-600" /> },
      { title: "Digestifs", items: digestifs, icon: <Wine className="w-5 h-5 mr-2 text-green-600" /> }
    ];

    return (
      <div className="space-y-8">
        {categories.map((category, index) => 
          category.items.length > 0 && (
            <div key={index} className="mb-8">
              <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                {category.icon}
                {category.title}
              </h4>
              <div className="grid gap-4">
                {category.items.map((item, itemIndex) => (
                  <Card key={itemIndex} className="group hover:shadow-md transition-all duration-300 border-0 bg-white/90 backdrop-blur-sm">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h5 className="font-semibold text-gray-900 mb-1">{item.nom}</h5>
                          <p className="text-gray-600 text-sm">{item.description}</p>
                        </div>
                        <Badge variant="secondary" className="bg-blue-100 text-blue-700 ml-4 font-semibold whitespace-nowrap">
                          {item.prix}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    );
  };

  return (
    <section id="menu" className="py-20 bg-gradient-to-br from-red-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Notre Menu Traditionnel
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Découvrez notre sélection de spécialités portugaises authentiques, 
            préparées selon les traditions familiales
          </p>
        </div>

        {/* Menu Tabs */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-12 bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-lg">
            {Object.entries(categoryLabels).map(([key, label]) => (
              <TabsTrigger 
                key={key}
                value={key}
                className="flex items-center gap-2 text-sm font-medium py-3 px-4 rounded-xl transition-all duration-200 data-[state=active]:bg-red-600 data-[state=active]:text-white data-[state=active]:shadow-lg"
              >
                {categoryIcons[key]}
                <span className="hidden sm:inline">{label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Entrées */}
          <TabsContent value="entrees" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              {menuData.entrees?.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </TabsContent>

          {/* Plats */}
          <TabsContent value="plats" className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuData.plats?.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </TabsContent>

          {/* Desserts */}
          <TabsContent value="desserts" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              {menuData.desserts?.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </TabsContent>

          {/* Boissons */}
          <TabsContent value="boissons" className="space-y-8">
            <div className="max-w-4xl mx-auto space-y-8">
              <DrinkCategory items={menuData.boissons || []} />
            </div>
          </TabsContent>
        </Tabs>

        {/* Special Offer Banner */}
        <div className="mt-16 bg-gradient-to-r from-red-600 via-red-700 to-blue-600 rounded-2xl p-8 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%2523ffffff%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Menu Découverte</h3>
            <p className="text-lg mb-6 opacity-90">
              Laissez-nous vous faire découvrir les saveurs authentiques du Portugal
            </p>
            <p className="text-xl font-semibold">
              Entrée + Plat + Dessert : <span className="text-yellow-300">35€</span>
            </p>
            <p className="text-sm opacity-80 mt-2">
              Disponible du mardi au vendredi (sur réservation)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;