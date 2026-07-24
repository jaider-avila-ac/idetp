import React from 'react';
import { Baby, BookOpen, GraduationCap, Sun } from 'lucide-react';
import AmbientOrbs from '../../../components/AmbientOrbs';

const niveles = [
  { icon: Baby, label: 'Preescolar', accent: 'green' },
  { icon: BookOpen, label: 'Primaria', accent: 'yellow' },
  { icon: GraduationCap, label: 'Secundaria', accent: 'green' },
  { icon: Sun, label: 'Jornada Mañana y Tarde', accent: 'yellow' },
];

const accentClasses = {
  green: { bg: 'bg-colegio-green', border: 'hover:border-colegio-green' },
  yellow: { bg: 'bg-colegio-yellow', border: 'hover:border-colegio-yellow' },
};

export default function OfertaAcademica() {
  return (
    <section id="oferta-academica" className="scroll-mt-36 py-16 bg-white px-4 md:px-10 relative">
      <AmbientOrbs primary="green" secondary="yellow" />
      <div className="max-w-4xl mx-auto text-center relative">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Oferta Académica</h2>
        <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto mb-10">
          Atendemos a más de 1.000 estudiantes desde Preescolar hasta Secundaria, distribuidos en dos jornadas.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {niveles.map((n, i) => {
            const accent = accentClasses[n.accent];
            return (
              <div
                key={i}
                data-aos="fade-up"
                data-aos-delay={i * 100}
                className={`group flex flex-col bg-white border-2 border-gray-200 ${accent.border} transition-colors duration-300`}
              >
                <div className={`${accent.bg} h-16 flex items-center justify-center`}>
                  <n.icon className="text-white" size={26} />
                </div>
                <span className="font-medium text-gray-700 text-sm py-4 px-2">{n.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
