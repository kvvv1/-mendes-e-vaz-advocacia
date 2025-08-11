import React from 'react';
import { Award, Users, Shield, Trophy } from 'lucide-react';

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/** Resolve caminho das imagens considerando o BASE_URL do Vite (útil para deploy em subpasta) */}
        {(() => {
          // no-op para permitir uso de variáveis no JSX
        })()}
        {/** @ts-ignore: variables used inline below */}
        {/** eslint-disable-next-line */}
        {null}
        {/* Main Content */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
            Quem somos?
          </h2>

          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-4">
            Escritório de advocacia especializado em
            <span className="text-yellow-600 font-semibold"> Direito da Saúde, Cível, Sucessório, Família e Empresarial</span>,
            além de demandas digitais como
            <span className="text-yellow-600 font-semibold"> Recuperação de Contas, Desbloqueio em Redes Sociais e e-commerce</span>.
          </p>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Atuamos com foco na solução estratégica de conflitos, oferecendo assessoria jurídica personalizada para pessoas físicas e empresas.
            Valorizamos a agilidade, a ética e a excelência técnica, entregando suporte claro, eficaz e comprometido com os resultados.
          </p>
        </div>

        {/* Lawyers Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="text-center">
            <div className="w-64 h-64 mx-auto mb-6 rounded-full bg-gray-200 overflow-hidden shadow-xl">
              <img 
                src={`${import.meta.env.BASE_URL}images/vaz.webp`}
                alt="Guilherme Coelho Vaz"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">
              Guilherme Coelho Vaz
            </h3>
            <p className="text-yellow-600 font-semibold mb-4">Sócio Fundador</p>
            <p className="text-gray-600 leading-relaxed">
              Especialista em Direito da Saúde com mais de 15 anos de experiência. 
              Reconhecido pela expertise em casos de alta complexidade e defesa de profissionais médicos.
            </p>
          </div>

          <div className="text-center">
            <div className="w-64 h-64 mx-auto mb-6 rounded-full bg-gray-200 overflow-hidden shadow-xl">
              <img 
                src={`${import.meta.env.BASE_URL}images/mendes.webp`}
                alt="Henrique Mendes"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">
              Henrique Mendes
            </h3>
            <p className="text-yellow-600 font-semibold mb-4">Sócio Fundador</p>
            <p className="text-gray-600 leading-relaxed">
              Advogado especializado em consultoria preventiva e compliance para área da saúde. 
              Reconhecido pela abordagem estratégica e resultados consistentes.
            </p>
          </div>
        </div>

        {/* Credentials Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-yellow-100 rounded-full flex items-center justify-center">
              <Award className="h-8 w-8 text-yellow-600" />
            </div>
            <h4 className="font-bold text-slate-900 mb-2">Excelência</h4>
            <p className="text-sm text-gray-600">Reconhecimento profissional</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-yellow-100 rounded-full flex items-center justify-center">
              <Users className="h-8 w-8 text-yellow-600" />
            </div>
            <h4 className="font-bold text-slate-900 mb-2">Experiência</h4>
            <p className="text-sm text-gray-600">Anos de atuação sólida</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-yellow-100 rounded-full flex items-center justify-center">
              <Shield className="h-8 w-8 text-yellow-600" />
            </div>
            <h4 className="font-bold text-slate-900 mb-2">Proteção</h4>
            <p className="text-sm text-gray-600">Defesa especializada</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-yellow-100 rounded-full flex items-center justify-center">
              <Trophy className="h-8 w-8 text-yellow-600" />
            </div>
            <h4 className="font-bold text-slate-900 mb-2">Resultados</h4>
            <p className="text-sm text-gray-600">Histórico de sucesso</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;