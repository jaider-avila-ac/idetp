import React from 'react';
import { ChevronRight, Calendar, Newspaper } from 'lucide-react';

const accentClasses = {
  green: { bg: 'bg-colegio-green', border: 'group-hover:border-colegio-green', text: 'group-hover:text-colegio-green' },
  yellow: { bg: 'bg-colegio-yellow', border: 'group-hover:border-colegio-yellow', text: 'group-hover:text-colegio-yellow' },
};

export default function NewsCard({ item, delay = 0 }) {
  const accent = accentClasses[item.accent];
  return (
    <a
      href="/noticias"
      data-aos="fade-up"
      data-aos-delay={delay}
      className={`group flex flex-col bg-white border-2 border-gray-200 ${accent.border} transition-colors duration-300`}
    >
      {/* Zona 1: imagen */}
      <div className="relative h-44 w-full overflow-hidden">
        <img
          src={item.image}
          alt="Estudiantes del IDETP"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        <span className={`absolute top-3 left-3 ${accent.bg} text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 flex items-center gap-1.5`}>
          <Newspaper size={12} /> Novedades
        </span>
      </div>

      {/* Zona 2: cuerpo */}
      <div className="p-6 flex-1">
        <h3 className={`font-bold text-gray-800 text-xl mb-3 transition-colors ${accent.text}`}>Título Noticia {item.id}</h3>
        <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed">Descubre las últimas novedades y logros de nuestra institución educativa.</p>
      </div>

      {/* Zona 3: footer */}
      <div className={`${accent.bg} px-6 py-3 flex items-center justify-between`}>
        <span className="text-white font-semibold text-sm flex items-center gap-1">
          Leer más <ChevronRight size={15} />
        </span>
        <span className="text-white/80 text-xs flex items-center gap-1">
          <Calendar size={13} /> {item.date}
        </span>
      </div>
    </a>
  );
}
