import React from 'react';
import { Instagram, Facebook, Youtube } from 'lucide-react';
import AmbientOrbs from '../../../components/AmbientOrbs';

const redes = [
  { accent: 'green', icon: Instagram, name: 'Instagram', href: 'https://www.instagram.com/', note: 'Fotos y novedades del día a día institucional' },
  { accent: 'yellow', icon: Facebook, name: 'Facebook', href: 'https://www.facebook.com/', note: 'Noticias, eventos y comunicados a la comunidad' },
  { accent: 'green', icon: Youtube, name: 'YouTube', href: 'https://www.youtube.com/', note: 'Actos cívicos, izadas de bandera y transmisiones' },
];

const accentClasses = {
  green: { bg: 'bg-colegio-green', border: 'group-hover:border-colegio-green', text: 'group-hover:text-colegio-green' },
  yellow: { bg: 'bg-colegio-yellow', border: 'group-hover:border-colegio-yellow', text: 'group-hover:text-colegio-yellow' },
};

export default function SocialGrid() {
  return (
    <section className="py-16 px-4 md:px-10 max-w-4xl mx-auto relative">
      <AmbientOrbs primary="green" secondary="yellow" />
      <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center relative">Síguenos en redes</h2>
      <p className="text-gray-500 text-center mb-10 relative">Nuestros canales oficiales de comunicación digital.</p>
      <div className="space-y-6 relative">
        {redes.map((r, i) => {
          const accent = accentClasses[r.accent];
          return (
            <a
              key={i}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className={`group flex flex-col sm:flex-row bg-white border-2 border-gray-200 ${accent.border} transition-colors duration-300`}
            >
              {/* Zona 1: icono */}
              <div className={`${accent.bg} w-full sm:w-24 h-20 sm:h-auto flex items-center justify-center shrink-0`}>
                <r.icon size={30} className="text-white" />
              </div>

              {/* Zona 2: cuerpo */}
              <div className="flex-1 p-6">
                <h3 className={`font-bold text-gray-800 transition-colors ${accent.text}`}>{r.name}</h3>
                <p className="text-gray-500 text-sm mt-1 leading-relaxed">{r.note}</p>
              </div>

              {/* Zona 3: estado */}
              <div className="flex sm:flex-col items-center justify-center gap-1 px-6 py-4 sm:py-0 sm:w-36 border-t sm:border-t-0 sm:border-l border-gray-200 shrink-0">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-colegio-green">
                  <span className="w-2 h-2 bg-colegio-green"></span>
                  Activo
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
