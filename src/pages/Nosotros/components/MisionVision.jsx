import React from 'react';
import { Target, Eye } from 'lucide-react';
import AmbientOrbs from '../../../components/AmbientOrbs';

const cards = [
  {
    icon: Target,
    title: 'Misión',
    text: 'Ofrecer educación de alta calidad que responda a las necesidades económicas, sociales y culturales de los niños y jóvenes de los sectores populares de Barranquilla, especialmente del sur-occidente, con opciones diversas en énfasis que contribuyan al mejoramiento personal y satisfagan las necesidades de estudiantes y comunidad. El proceso educativo no solo prepara para el mundo laboral, sino también para la formación socio-humanista del estudiante y su participación sana y constructiva en la comunidad.',
    accent: 'green',
  },
  {
    icon: Eye,
    title: 'Visión',
    text: 'Ser una institución modelo en excelencia académica y una de las referentes del sur-occidente de Barranquilla. Nuestros egresados se distinguen como profesionales capaces y ciudadanos cultos, con alto sentido de responsabilidad social, sensibilidad hacia el medio ambiente y respeto por la dignidad humana.',
    accent: 'yellow',
  },
];

const accentClasses = {
  green: 'bg-colegio-green',
  yellow: 'bg-colegio-yellow',
};

export default function MisionVision() {
  return (
    <section id="mision-vision" className="scroll-mt-36 py-16 px-4 md:px-10 max-w-5xl mx-auto relative overflow-hidden">
      <AmbientOrbs primary="yellow" secondary="green" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative">
        {cards.map((card, i) => (
          <div key={i} data-aos="fade-up" data-aos-delay={i * 150} className="flex flex-col border-2 border-gray-200">
            {/* Zona 1: encabezado */}
            <div className={`${accentClasses[card.accent]} px-8 py-5 flex items-center gap-3`}>
              <card.icon className="text-white" size={28} />
              <h2 className="text-xl font-bold text-white">{card.title}</h2>
            </div>
            {/* Zona 2: cuerpo */}
            <p className="text-gray-600 leading-relaxed p-8 flex-1">{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
