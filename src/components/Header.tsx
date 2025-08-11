import React, { useState, useEffect } from 'react';
import { Menu, X, Scale } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/5531996574312?text=Olá, gostaria de falar com o escritório para entender como vocês podem me ajudar.', '_blank');
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-slate-900 shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Scale className="h-8 w-8 text-yellow-500" />
            <div className="text-white">
              <div className="text-xl font-serif font-bold">MENDES & VAZ</div>
              <div className="text-xs uppercase tracking-wide text-yellow-500">Sociedade de Advogados</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('inicio')}
              className="text-white hover:text-yellow-500 transition-colors duration-200"
            >
              Início
            </button>
            <button 
              onClick={() => scrollToSection('sobre')}
              className="text-white hover:text-yellow-500 transition-colors duration-200"
            >
              Sobre Nós
            </button>
            <button 
              onClick={() => scrollToSection('especialidades')}
              className="text-white hover:text-yellow-500 transition-colors duration-200"
            >
              Especialidades
            </button>
            <button 
              onClick={() => scrollToSection('contato')}
              className="text-white hover:text-yellow-500 transition-colors duration-200"
            >
              Contato
            </button>
            <button 
              onClick={openWhatsApp}
              className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 px-6 py-2 rounded-md font-semibold transition-colors duration-200"
            >
              WhatsApp (31) 99657-4312
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-slate-800">
            <nav className="py-4 space-y-2">
              <button 
                onClick={() => scrollToSection('inicio')}
                className="block w-full text-left px-4 py-2 text-white hover:text-yellow-500 transition-colors duration-200"
              >
                Início
              </button>
              <button 
                onClick={() => scrollToSection('sobre')}
                className="block w-full text-left px-4 py-2 text-white hover:text-yellow-500 transition-colors duration-200"
              >
                Sobre Nós
              </button>
              <button 
                onClick={() => scrollToSection('especialidades')}
                className="block w-full text-left px-4 py-2 text-white hover:text-yellow-500 transition-colors duration-200"
              >
                Especialidades
              </button>
              <button 
                onClick={() => scrollToSection('contato')}
                className="block w-full text-left px-4 py-2 text-white hover:text-yellow-500 transition-colors duration-200"
              >
                Contato
              </button>
              <button 
                onClick={openWhatsApp}
                className="mx-4 mt-4 bg-yellow-500 hover:bg-yellow-600 text-slate-900 px-6 py-2 rounded-md font-semibold transition-colors duration-200 block w-auto"
              >
                WhatsApp (31) 99657-4312
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;