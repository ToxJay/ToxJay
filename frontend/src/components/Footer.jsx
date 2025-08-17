import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Wine } from 'lucide-react';
import { mockData } from '../mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2280%22%20height%3D%2280%22%20viewBox%3D%220%200%2080%2080%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M40%2010L60%2030L40%2050L20%2030Z%22%20fill%3D%22white%22%20opacity%3D%220.1%22/%3E%3C/svg%3E')] bg-repeat"></div>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Restaurant Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">F</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Restaurant Fado</h3>
                  <p className="text-gray-400 text-sm">Saveurs authentiques du Portugal</p>
                </div>
              </div>
              
              <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
                Depuis 2015, Restaurant Fado vous fait découvrir l'authentique cuisine portugaise 
                dans une ambiance chaleureuse et familiale au cœur de Pétange.
              </p>

              <div className="flex space-x-4">
                <a 
                  href="#" 
                  className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors duration-200"
                  aria-label="Facebook"
                >
                  <Facebook size={20} />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-pink-600 hover:bg-pink-700 rounded-full flex items-center justify-center transition-colors duration-200"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-6">Navigation</h4>
              <ul className="space-y-3">
                <li>
                  <button 
                    onClick={() => scrollToSection('accueil')}
                    className="text-gray-300 hover:text-red-400 transition-colors duration-200"
                  >
                    Accueil
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('apropos')}
                    className="text-gray-300 hover:text-red-400 transition-colors duration-200"
                  >
                    À propos
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('menu')}
                    className="text-gray-300 hover:text-red-400 transition-colors duration-200"
                  >
                    Notre Menu
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('galerie')}
                    className="text-gray-300 hover:text-red-400 transition-colors duration-200"
                  >
                    Galerie
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="text-gray-300 hover:text-red-400 transition-colors duration-200"
                  >
                    Réservations
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-6">Contact</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin size={18} className="text-red-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {mockData.restaurant.address}
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone size={18} className="text-red-400 flex-shrink-0" />
                  <p className="text-gray-300 text-sm">{mockData.restaurant.phone}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={18} className="text-red-400 flex-shrink-0" />
                  <p className="text-gray-300 text-sm">{mockData.restaurant.email}</p>
                </div>
              </div>

              {/* Quick Hours */}
              <div className="mt-6 p-4 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
                <h5 className="flex items-center text-white font-medium mb-3">
                  <Clock size={16} className="mr-2 text-red-400" />
                  Horaires Today
                </h5>
                <div className="text-sm text-gray-300">
                  <div className="flex justify-between">
                    <span>Mardi - Jeudi:</span>
                    <span>18:00 - 22:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Vendredi - Dimanche:</span>
                    <span>12:00 - 22:30</span>
                  </div>
                  <div className="flex justify-between text-red-400">
                    <span>Lundi:</span>
                    <span>Fermé</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-gray-400 text-sm text-center md:text-left">
                <p>© {currentYear} Restaurant Fado. Tous droits réservés.</p>
                <p className="mt-1">Fait avec ❤️ pour partager la culture portugaise</p>
              </div>
              
              <div className="flex items-center space-x-6 text-gray-400 text-sm">
                <span className="flex items-center">
                  <Wine size={16} className="mr-2 text-red-400" />
                  Licence IV
                </span>
                <span>|</span>
                <span>Consommation avec modération</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;