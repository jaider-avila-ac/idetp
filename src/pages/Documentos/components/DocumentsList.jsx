import React from 'react';
import { ScrollText, BookMarked, TrendingUp, ExternalLink } from 'lucide-react';
import AmbientOrbs from '../../../components/AmbientOrbs';
import manualConvivenciaPdf from '../../../assets/documentos/Manual-de-convivencia-v-04-2019.pdf';

const documentos = [
  {
    accent: 'green',
    icon: ScrollText,
    title: 'SIEE — Sistema Institucional de Evaluación de Estudiantes',
    description: 'Define los criterios, escalas y procedimientos con los que la institución evalúa el desempeño académico.',
    href: manualConvivenciaPdf,
  },
  {
    accent: 'yellow',
    icon: BookMarked,
    title: 'Manual de Convivencia',
    description: 'Establece los derechos, deberes y acuerdos de convivencia de estudiantes, familias y docentes.',
    href: manualConvivenciaPdf,
  },
  {
    accent: 'green',
    icon: TrendingUp,
    title: 'PMI — Plan de Mejoramiento Institucional',
    description: 'Recoge el plan de acción y seguimiento con el que la institución trabaja su mejora continua.',
    href: manualConvivenciaPdf,
  },
];

const accentClasses = {
  green: { bg: 'bg-colegio-green', border: 'group-hover:border-colegio-green', text: 'group-hover:text-colegio-green' },
  yellow: { bg: 'bg-colegio-yellow', border: 'group-hover:border-colegio-yellow', text: 'group-hover:text-colegio-yellow' },
};

export default function DocumentsList() {
  return (
    <section className="py-16 px-4 md:px-10 max-w-4xl mx-auto relative">
      <AmbientOrbs primary="green" secondary="yellow" />
      <div className="space-y-6 relative">
        {documentos.map((doc, i) => {
          const accent = accentClasses[doc.accent];
          return (
            <a
              key={i}
              href={doc.href}
              target="_blank"
              rel="noopener noreferrer"
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className={`group flex flex-col sm:flex-row bg-white border-2 border-gray-200 ${accent.border} transition-colors duration-300`}
            >
              {/* Zona 1: icono */}
              <div className={`${accent.bg} w-full sm:w-24 h-20 sm:h-auto flex items-center justify-center shrink-0`}>
                <doc.icon size={30} className="text-white" />
              </div>

              {/* Zona 2: cuerpo */}
              <div className="flex-1 p-6">
                <h3 className={`font-bold text-gray-800 transition-colors ${accent.text}`}>{doc.title}</h3>
                <p className="text-gray-500 text-sm mt-1 leading-relaxed">{doc.description}</p>
              </div>

              {/* Zona 3: footer / acción */}
              <div className="flex sm:flex-col items-center justify-center gap-1 px-6 py-4 sm:py-0 sm:w-40 border-t sm:border-t-0 sm:border-l border-gray-200 text-colegio-green font-semibold text-sm shrink-0">
                Ver documento <ExternalLink size={16} />
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
