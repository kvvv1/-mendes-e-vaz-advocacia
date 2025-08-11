import React from 'react';
import { HeartPulse, Users, Scale, Briefcase, Unlock, FileText } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: HeartPulse,
      title: 'Direito da Saúde',
      description: 'Atuação completa para profissionais e instituições de saúde, incluindo consultivo e contencioso.'
    },
    {
      icon: Scale,
      title: 'Direito Cível',
      description: 'Demandas cíveis em geral, responsabilidade civil, contratos e indenizações.'
    },
    {
      icon: FileText,
      title: 'Direito Sucessório',
      description: 'Inventários, partilhas e planejamento sucessório com segurança jurídica.'
    },
    {
      icon: Users,
      title: 'Direito de Família',
      description: 'Divórcios, guarda, alimentos e soluções consensuais com abordagem humanizada.'
    },
    {
      icon: Briefcase,
      title: 'Direito Empresarial',
      description: 'Assessoramento jurídico a empresas, contratos, societário e compliance.'
    },
    {
      icon: Unlock,
      title: 'Demandas Digitais',
      description: 'Recuperação de contas, desbloqueio em redes sociais e questões de e-commerce.'
    }
  ];

  return (
    <section id="especialidades" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
            Áreas de <span className="text-yellow-600">Atuação</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Assessoria jurídica personalizada para pessoas físicas e empresas, com agilidade, ética e excelência técnica.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-yellow-100 rounded-full flex items-center justify-center">
                <service.icon className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-serif font-bold text-slate-900 mb-4 text-center">
                {service.title}
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;