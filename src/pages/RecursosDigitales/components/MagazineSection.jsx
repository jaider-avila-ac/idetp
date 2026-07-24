import React from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import AmbientOrbs from '../../../components/AmbientOrbs';

const CATALOG_URL = 'https://publicolor.netlify.app/catalogo';

const editions = [
  { accent: 'green', number: '01', theme: 'Comunidad y Territorio' },
  { accent: 'yellow', number: '02', theme: 'Ciencia y Tecnología' },
  { accent: 'green', number: '03', theme: 'Arte y Cultura' },
  { accent: 'yellow', number: '04', theme: 'Deporte y Bienestar' },
];

const accentClasses = {
  green: { bg: 'bg-colegio-green', spine: 'bg-colegio-green-dark', border: 'group-hover:border-colegio-green' },
  yellow: { bg: 'bg-colegio-yellow', spine: 'bg-colegio-yellow-dark', border: 'group-hover:border-colegio-yellow' },
};

export default function MagazineSection() {
  return (
    <section className="py-16 px-4 md:px-10 max-w-6xl mx-auto relative">
      <AmbientOrbs primary="green" secondary="yellow" />
      <div className="text-center mb-12 relative">
        <span className="inline-flex items-center gap-2 bg-colegio-green text-white text-xs font-bold uppercase tracking-wider px-4 py-1.5 mb-4">
          <BookOpen size={14} /> Publicación institucional
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">Revista Académica IDETP</h2>
        <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
          Conoce las ediciones de nuestra revista, con los proyectos, logros y voces de la comunidad educativa.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 relative">
        {editions.map((ed, i) => {
          const accent = accentClasses[ed.accent];
          return (
            <div
              key={i}
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className={`group flex flex-col bg-white border-2 border-gray-200 ${accent.border} transition-colors duration-300`}
            >
              {/* Zona 1: portada */}
              <div className={`relative ${accent.bg} aspect-[3/4] flex flex-col justify-between p-4 overflow-hidden`}>
                <div className={`absolute left-0 top-0 bottom-0 w-2 ${accent.spine}`}></div>
                <span className="text-white/80 text-[10px] font-bold uppercase tracking-widest pl-3">Revista Académica</span>
                <div className="pl-3">
                  <span className="block text-white text-6xl font-black leading-none">{ed.number}</span>
                  <span className="block text-white font-bold text-sm mt-2 leading-snug">{ed.theme}</span>
                </div>
              </div>

              {/* Zona 2: cuerpo */}
              <div className="p-4 flex-1">
                <h3 className="font-bold text-gray-800 text-sm">Edición N.° {ed.number}</h3>
                <p className="text-gray-500 text-xs mt-1 leading-relaxed">
                  {ed.theme}: artículos, proyectos y experiencias de nuestra comunidad educativa.
                </p>
              </div>

              {/* Zona 3: acción */}
              <a
                href={CATALOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${accent.bg} text-white text-sm font-semibold px-4 py-3 flex items-center justify-between`}
              >
                Ver más
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
