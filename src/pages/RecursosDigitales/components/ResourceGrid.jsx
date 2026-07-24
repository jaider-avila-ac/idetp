import React from 'react';
import { LayoutDashboard, Mail, ClipboardList, Smartphone, ExternalLink } from 'lucide-react';
import AmbientOrbs from '../../../components/AmbientOrbs';

const recursos = [
  {
    accent: 'green',
    icon: LayoutDashboard,
    title: 'Google Classroom',
    description: 'Aulas virtuales, tareas y material de clase para estudiantes y docentes.',
    href: 'https://classroom.google.com/h',
    action: 'Abrir Classroom',
  },
  {
    accent: 'yellow',
    icon: Mail,
    title: 'Correo Institucional',
    description: 'Correo de Google Workspace para la comunidad educativa (@idetp.edu.co).',
    href: 'https://mail.google.com/a/idetp.edu.co',
    action: 'Abrir correo',
  },
  {
    accent: 'green',
    icon: ClipboardList,
    title: 'Boletines de Calificaciones',
    description: 'Consulta virtual de notas y seguimiento académico para padres de familia.',
    href: 'https://www.sistemasc3.com/diamantePadres/index.php?clave=ETP',
    action: 'Consultar notas',
  },
  {
    accent: 'yellow',
    icon: Smartphone,
    title: 'IdetpApp',
    description: 'Aplicación móvil institucional para estudiantes y padres.',
    href: null,
    action: 'Solicitar en secretaría',
  },
];

const accentClasses = {
  green: { bg: 'bg-colegio-green', border: 'group-hover:border-colegio-green', text: 'group-hover:text-colegio-green' },
  yellow: { bg: 'bg-colegio-yellow', border: 'group-hover:border-colegio-yellow', text: 'group-hover:text-colegio-yellow' },
};

export default function ResourceGrid() {
  return (
    <section className="py-16 px-4 md:px-10 max-w-6xl mx-auto relative">
      <AmbientOrbs primary="yellow" secondary="green" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 relative">
        {recursos.map((r, i) => {
          const accent = accentClasses[r.accent];
          const Wrapper = r.href ? 'a' : 'div';
          return (
            <Wrapper
              key={i}
              {...(r.href ? { href: r.href, target: '_blank', rel: 'noopener noreferrer' } : {})}
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className={`group flex flex-col bg-white border-2 border-gray-200 ${accent.border} transition-colors duration-300 ${r.href ? 'cursor-pointer' : ''}`}
            >
              {/* Zona 1: icono */}
              <div className={`${accent.bg} h-20 flex items-center justify-center`}>
                <r.icon size={30} className="text-white" />
              </div>

              {/* Zona 2: cuerpo */}
              <div className="p-6 flex-1">
                <h3 className={`font-bold text-gray-800 transition-colors ${accent.text}`}>{r.title}</h3>
                <p className="text-gray-500 text-sm mt-1 leading-relaxed">{r.description}</p>
              </div>

              {/* Zona 3: footer */}
              <div className="px-6 py-3 border-t border-gray-200 flex items-center justify-between text-sm font-semibold text-gray-600">
                {r.action}
                {r.href && <ExternalLink size={15} />}
              </div>
            </Wrapper>
          );
        })}
      </div>
    </section>
  );
}
