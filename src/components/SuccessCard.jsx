import React from 'react';
import { Quote } from 'lucide-react';

const accentClasses = {
  green: { bg: 'bg-colegio-green', text: 'text-colegio-green', border: 'group-hover:border-colegio-green' },
  yellow: { bg: 'bg-colegio-yellow', text: 'text-colegio-yellow', border: 'group-hover:border-colegio-yellow' },
};

export default function SuccessCard({ item, delay = 0 }) {
  const accent = accentClasses[item.accent];
  return (
    <div
      data-aos="zoom-in"
      data-aos-delay={delay}
      className={`group flex flex-col border-2 border-gray-200 ${accent.border} transition-colors duration-300`}
    >
      {/* Zona 1: foto */}
      <div className="relative h-36 w-full overflow-hidden">
        <img
          src={item.image}
          alt="Comunidad educativa IDETP"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      {/* Zona 2: cuerpo (cita) */}
      <div className="p-5 flex-1 bg-white relative">
        <Quote size={26} className={`${accent.text} mb-2`} />
        <p className="text-gray-600 text-sm leading-relaxed italic">"{item.quote}"</p>
      </div>

      {/* Zona 3: footer (autor) */}
      <div className={`${accent.bg} px-5 py-3`}>
        <p className="text-white font-bold text-sm leading-tight">{item.name}</p>
        <p className="text-white/75 text-xs mt-0.5">{item.role}</p>
      </div>
    </div>
  );
}
