import React from 'react';
import { Users, FileText, ShieldCheck, MonitorCheck } from 'lucide-react';
import AmbientOrbs from '../../../components/AmbientOrbs';

const documentos = [
  { accent: 'green', icon: Users, text: 'Cédulas de ambos padres o acudientes, ampliadas al 150%' },
  { accent: 'yellow', icon: FileText, text: 'Constancia de estudio (Transición) o último informe académico (otros grados)' },
  { accent: 'green', icon: ShieldCheck, text: 'Certificado de convivencia escolar' },
  { accent: 'yellow', icon: MonitorCheck, text: 'Formulario de inscripción diligenciado en la plataforma SIAN' },
];

const accentClasses = {
  green: { bg: 'bg-colegio-green', border: 'hover:border-colegio-green' },
  yellow: { bg: 'bg-colegio-yellow', border: 'hover:border-colegio-yellow' },
};

export default function RequiredDocuments() {
  return (
    <section className="py-16 px-4 md:px-10 max-w-5xl mx-auto bg-white relative">
      <AmbientOrbs primary="green" secondary="yellow" />
      <h2 className="text-2xl font-bold text-gray-800 mb-10 text-center relative">Documentos generales</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 relative">
        {documentos.map((d, i) => {
          const accent = accentClasses[d.accent];
          return (
            <div
              key={i}
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className={`group flex flex-col bg-white border-2 border-gray-200 ${accent.border} transition-colors duration-300`}
            >
              <div className={`${accent.bg} h-16 flex items-center justify-center`}>
                <d.icon size={24} className="text-white" />
              </div>
              <p className="text-gray-600 text-xs leading-relaxed p-4 flex-1">{d.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
