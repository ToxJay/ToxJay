import React, { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X, Phone, MapPin } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-red-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Restaurant Fado</h1>
              <p className="text-xs text-gray-600 -mt-1">Pétange, Luxembourg</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('accueil')}
              className="text-gray-700 hover:text-red-600 transition-colors duration-200 font-medium"
            >
              Accueil
            </button>
            <button 
              onClick={() => scrollToSection('apropos')}
              className="text-gray-700 hover:text-red-600 transition-colors duration-200 font-medium"
            >
              À propos
            </button>
            <button 
              onClick={() => scrollToSection('menu')}
              className="text-gray-700 hover:text-red-600 transition-colors duration-200 font-medium"
            >
              Menu
            </button>
            <button 
              onClick={() => scrollToSection('galerie')}
              className="text-gray-700 hover:text-red-600 transition-colors duration-200 font-medium"
            >
              Galerie
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-red-600 transition-colors duration-200 font-medium"
            >
              Contact
            </button>
          </nav>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center text-sm text-gray-600">
              <Phone size={16} className="mr-2 text-red-600" />
              +352 50 12 34
            </div>
            <Button 
              onClick={() => scrollToSection('contact')}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Réserver
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 bg-white/95 backdrop-blur-sm">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('accueil')}
                className="text-left text-gray-700 hover:text-red-600 transition-colors py-2 font-medium"
              >
                Accueil
              </button>
              <button 
                onClick={() => scrollToSection('apropos')}
                className="text-left text-gray-700 hover:text-red-600 transition-colors py-2 font-medium"
              >
                À propos
              </button>
              <button 
                onClick={() => scrollToSection('menu')}
                className="text-left text-gray-700 hover:text-red-600 transition-colors py-2 font-medium"
              >
                Menu
              </button>
              <button 
                onClick={() => scrollToSection('galerie')}
                className="text-left text-gray-700 hover:text-red-600 transition-colors py-2 font-medium"
              >
                Galerie
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-left text-gray-700 hover:text-red-600 transition-colors py-2 font-medium"
              >
                Contact
              </button>
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center text-sm text-gray-600 mb-3">
                  <Phone size={16} className="mr-2 text-red-600" />
                  +352 50 12 34
                </div>
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-full transition-all duration-200"
                >
                  Réserver une table
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;