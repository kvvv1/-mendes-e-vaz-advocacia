import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="inicio" 
      className="min-h-screen bg-slate-900 flex items-start justify-center relative overflow-hidden pt-32 md:pt-40 pb-24 md:pb-32"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)'
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-6 leading-tight">
          Excelência Jurídica em{' '}
          <span className="text-yellow-500">Direito da Saúde, Cível, Sucessório, Família, Empresarial e Demandas Digitais</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Atuamos com foco na solução estratégica de conflitos, prestando assessoria jurídica personalizada para pessoas físicas e empresas. 
          Prezamos pela agilidade, ética e excelência técnica, oferecendo suporte de forma clara, eficaz e comprometida com resultados.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={() => scrollToSection('contato')}
            className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 px-8 py-4 rounded-md font-semibold text-lg transition-all duration-200 transform hover:scale-105"
          >
            Entre em contato agora
          </button>
          <button 
            onClick={() => scrollToSection('especialidades')}
            className="border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-slate-900 px-8 py-4 rounded-md font-semibold text-lg transition-all duration-200 transform hover:scale-105"
          >
            Nossas Áreas
          </button>
        </div>
        
        <div className="mt-12 mb-12 md:mb-16">
          <button
            onClick={() => scrollToSection('especialidades')}
            className="text-yellow-500 hover:text-yellow-400 transition-colors duration-200 animate-bounce"
            aria-label="Ver especialidades"
            title="Ver especialidades"
          >
            <ArrowDown size={32} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;