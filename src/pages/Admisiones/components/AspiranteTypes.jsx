import React from 'react';
import { Contact, Globe } from 'lucide-react';

const tipos = [
  {
    accent: 'green',
    icon: Contact,
    title: 'Aspirantes colombianos',
    items: [
      'Registro civil legible (menores de 7 años)',
      'Tarjeta de identidad ampliada al 150% (mayores de 7 años)',
    ],
  },
  {
    accent: 'yellow',
    icon: Globe,
    title: 'Aspirantes extranjeros',
    items: [
      'Pasaporte vigente',
      'Permiso por Protección Temporal (PPT) o certificación de trámite PPT',
    ],
  },
];

const accentClasses = {
  green: 'bg-colegio-green',
  yellow: 'bg-colegio-yellow',
};

export default function AspiranteTypes() {
  return (
    <section className="py-16 px-4 md:px-10 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">Según tu situación</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {tipos.map((t, i) => (
          <div key={i} data-aos="fade-up" data-aos-delay={i * 150} className="flex flex-col bg-white border-2 border-gray-200">
            {/* Zona 1: encabezado */}
            <div className={`${accentClasses[t.accent]} px-6 py-5 flex items-center gap-3`}>
              <t.icon className="text-white" size={26} />
              <h3 className="font-bold text-white text-lg">{t.title}</h3>
            </div>
            {/* Zona 2: cuerpo */}
            <ul className="p-6 space-y-2 flex-1">
              {t.items.map((item, j) => (
                <li key={j} className="text-gray-600 text-sm flex items-start gap-2">
                  <span className="text-colegio-yellow mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
