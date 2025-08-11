import React from 'react';

const CallToAction = () => {
  const openWhatsApp = () => {
    window.open('https://wa.me/5531996574312?text=Olá, gostaria de falar com o escritório para entender como vocês podem me ajudar.', '_blank');
  };

  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
          Suporte jurídico claro, eficaz e{' '}
          <span className="text-yellow-500">comprometido com resultados</span>
        </h2>
        
        <p className="text-xl text-gray-300 mb-8 leading-relaxed">
          Prestamos assessoria jurídica personalizada para pessoas físicas e empresas, com agilidade e excelência técnica.
        </p>
        
        <button 
          onClick={openWhatsApp}
          className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 px-12 py-4 rounded-md font-semibold text-xl transition-all duration-200 transform hover:scale-105"
        >
          Entre em contato agora
        </button>
      </div>
    </section>
  );
};

export default CallToAction;