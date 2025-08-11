import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Dr. João Silva',
      role: 'Médico Cirurgião',
      image: 'https://images.pexels.com/photos/612999/pexels-photo-612999.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      text: 'A Mendes & Vaz foi essencial para proteger minha clínica de um processo injusto. Atendimento impecável e resultados concretos.'
    },
    {
      name: 'Dra. Maria Fernandes',
      role: 'Diretora Médica',
      image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      text: 'Profissionais excepcionais que entregam segurança jurídica real. A consultoria preventiva evitou vários problemas futuros.'
    },
    {
      name: 'Dr. Carlos Mendes',
      role: 'Proprietário de Hospital',
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      text: 'A experiência e conhecimento técnico da equipe são impressionantes. Recomendo sem hesitação para qualquer profissional da saúde.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
            Depoimentos de <span className="text-yellow-600">Autoridade</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A confiança de nossos clientes é a base do nosso sucesso profissional.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-slate-50 rounded-lg p-8 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <h4 className="font-semibold text-slate-900">{testimonial.name}</h4>
                  <p className="text-sm text-yellow-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;