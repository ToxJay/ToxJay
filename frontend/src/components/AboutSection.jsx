import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Heart, Users, Award, Clock, Loader } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import API from '../services/api';

const AboutSection = () => {
  const { toast } = useToast();
  const [restaurantInfo, setRestaurantInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch restaurant info from API
  useEffect(() => {
    const fetchRestaurantInfo = async () => {
      try {
        setLoading(true);
        const data = await API.restaurant.getInfo();
        setRestaurantInfo(data);
      } catch (error) {
        console.error('Error fetching restaurant info:', error);
        toast({
          title: "Erreur de chargement",
          description: "Impossible de charger les informations du restaurant.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurantInfo();
  }, [toast]);

  const features = [
    {
      icon: <Heart className="w-6 h-6 text-red-600" />,
      title: "Passion Familiale",
      description: "Recettes transmises de génération en génération depuis 1950"
    },
    {
      icon: <Users className="w-6 h-6 text-blue-600" />,
      title: "Accueil Chaleureux", 
      description: "Une ambiance conviviale dans la pure tradition portugaise"
    },
    {
      icon: <Award className="w-6 h-6 text-green-600" />,
      title: "Ingrédients Authentiques",
      description: "Produits frais importés directement du Portugal"
    },
    {
      icon: <Clock className="w-6 h-6 text-orange-600" />,
      title: "Depuis 2015",
      description: "8 années d'excellence culinaire à Pétange"
    }
  ];

  if (loading) {
    return (
      <section id="apropos" className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Loader className="animate-spin mx-auto mb-4 w-8 h-8 text-red-600" />
            <p className="text-gray-600">Chargement des informations...</p>
          </div>
        </div>
      </section>
    );
  }

  if (!restaurantInfo) {
    return (
      <section id="apropos" className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-600">Informations non disponibles pour le moment.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="apropos" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            À Propos de {restaurantInfo.name}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Une histoire de passion culinaire et de tradition portugaise au cœur du Luxembourg
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Notre Histoire</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                {restaurantInfo.story}
              </p>
              <p className="text-gray-700 leading-relaxed">
                {restaurantInfo.description}
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg">
              <h4 className="font-semibold text-red-800 mb-2">Notre Mission</h4>
              <p className="text-red-700">
                Faire découvrir et partager la richesse de la gastronomie portugaise dans un 
                environnement familial et authentique, en honorant nos traditions tout en 
                créant de nouveaux souvenirs.
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:bg-white"
              >
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-gradient-to-r from-red-600 to-blue-600 rounded-2xl p-8 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">8+</div>
              <div className="text-sm opacity-90">Années d'Excellence</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">50+</div>
              <div className="text-sm opacity-90">Spécialités Portugaises</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">1000+</div>
              <div className="text-sm opacity-90">Clients Satisfaits</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">100%</div>
              <div className="text-sm opacity-90">Fait Maison</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;