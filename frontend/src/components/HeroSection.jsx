import React from 'react';
import { Button } from './ui/button';
import { ChefHat, MapPin, Clock } from 'lucide-react';

const HeroSection = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1643275477296-5db35ec00918')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>
        <div className="absolute inset-0 bg-red-900/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center text-white">
          {/* Main Heading */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-600 rounded-full mb-6 shadow-2xl">
              <ChefHat size={40} className="text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Restaurant
              <span className="block text-red-400 mt-2">Fado</span>
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl font-light mb-4 text-gray-200">
              Le goût authentique du Portugal
            </p>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              à Pétange, Luxembourg
            </p>
          </div>

          {/* Key Features */}
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 mb-12 text-sm md:text-base">
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
              <ChefHat size={18} className="mr-2 text-red-400" />
              <span>Cuisine Traditionnelle</span>
            </div>
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
              <MapPin size={18} className="mr-2 text-red-400" />
              <span>Pétange, Luxembourg</span>
            </div>
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
              <Clock size={18} className="mr-2 text-red-400" />
              <span>Ouvert 6j/7</span>
            </div>
          </div>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={() => scrollToSection('menu')}
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-2xl hover:shadow-red-500/25 transition-all duration-300 transform hover:scale-105 min-w-48"
            >
              Découvrir notre Menu
            </Button>
            <Button 
              onClick={() => scrollToSection('contact')}
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-red-600 px-8 py-4 rounded-full text-lg font-semibold bg-transparent backdrop-blur-sm transition-all duration-300 transform hover:scale-105 min-w-48"
            >
              Réserver une Table
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;