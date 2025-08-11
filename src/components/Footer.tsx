import React from 'react';
import { Scale, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Scale className="h-8 w-8 text-yellow-500" />
              <div>
                <div className="text-xl font-serif font-bold">MENDES & VAZ</div>
                <div className="text-xs uppercase tracking-wide text-yellow-500">Sociedade de Advogados</div>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed max-w-md">
              Escritório especializado em Direito da Saúde, oferecendo excelência jurídica 
              e proteção para profissionais e estabelecimentos de saúde.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('inicio')}
                  className="text-gray-300 hover:text-yellow-500 transition-colors duration-200"
                >
                  Início
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('sobre')}
                  className="text-gray-300 hover:text-yellow-500 transition-colors duration-200"
                >
                  Sobre Nós
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('especialidades')}
                  className="text-gray-300 hover:text-yellow-500 transition-colors duration-200"
                >
                  Especialidades
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contato')}
                  className="text-gray-300 hover:text-yellow-500 transition-colors duration-200"
                >
                  Contato
                </button>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-semibold mb-4">Redes Sociais</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-yellow-500 transition-colors duration-200" aria-label="Facebook" title="Facebook">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-yellow-500 transition-colors duration-200" aria-label="Instagram" title="Instagram">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-yellow-500 transition-colors duration-200" aria-label="LinkedIn" title="LinkedIn">
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-semibold mb-4">Contato</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <span className="block">Telefone: (31) 99657-4312</span>
              </li>
              <li>
                <span className="block">R. Rio Grande do Norte, 1435 - Funcionários</span>
                <span className="block">Belo Horizonte - MG, 30130-138</span>
                <span className="block">Edifício Savassi Premium</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=R.%20Rio%20Grande%20do%20Norte%2C%201435%20-%20Funcion%C3%A1rios%2C%20Belo%20Horizonte%20-%20MG%2C%2030130-138%20-%20Edif%C3%ADcio%20Savassi%20Premium"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-yellow-500 hover:text-yellow-400 font-semibold"
                  aria-label="Ver no mapa"
                  title="Ver no mapa"
                >
                  Ver no mapa
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Mendes & Vaz Sociedade de Advogados. Todos os direitos reservados.
            </p>
            <p className="text-gray-400 text-sm">
              OAB/SP 999.999 | CNPJ: 00.000.000/0001-00
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;