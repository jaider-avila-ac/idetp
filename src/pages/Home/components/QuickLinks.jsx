import React from 'react';
import { Building2, ClipboardCheck, FileStack, Laptop2, Radio, Mail } from 'lucide-react';

const links = [
  { icon: Building2, text: 'Nosotros', href: '/nosotros', accent: 'green' },
  { icon: ClipboardCheck, text: 'Admisiones', href: '/admisiones', accent: 'yellow' },
  { icon: FileStack, text: 'Documentos Institucionales', href: '/documentos', accent: 'green' },
  { icon: Laptop2, text: 'Recursos Digitales', href: '/recursos-digitales', accent: 'yellow' },
  { icon: Radio, text: 'Una Aventura Hacia Las Comunicaciones', href: '/comunicaciones', accent: 'green' },
  { icon: Mail, text: 'Contacto', href: '/contacto', accent: 'yellow' },
];

const accentClasses = {
  green: { bg: 'bg-colegio-green', border: 'hover:border-colegio-green' },
  yellow: { bg: 'bg-colegio-yellow', border: 'hover:border-colegio-yellow' },
};

export default function QuickLinks() {
  return (
    <section className="bg-white py-10 px-4 md:px-10 max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-6 gap-6 relative -mb-10 z-10">
      {links.map((item, index) => {
        const accent = accentClasses[item.accent];
        return (
          <a
            key={index}
            href={item.href}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className={`group flex flex-col border-2 border-gray-200 ${accent.border} transition-colors duration-300`}
          >
            <div className={`${accent.bg} w-full h-14 flex items-center justify-center text-white`}>
              <item.icon size={24} className="transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="p-3 text-center">
              <h3 className="font-bold text-gray-800 text-xs leading-snug">{item.text}</h3>
            </div>
          </a>
        );
      })}
    </section>
  );
}
