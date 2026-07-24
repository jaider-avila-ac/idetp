import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const politicas = [
 'Educación integral sin discriminación de clase, política o religión, respetando la Constitución Nacional.',
 'Integración de las tecnologías de la información y la comunicación en los procesos pedagógicos.',
 'Disciplina basada en la autocrítica, la autodisciplina, el diálogo y la persuasión, con principios democráticos de igualdad, respeto y tolerancia.',
 'Participación activa de padres y acudientes en los procesos educativos de sus hijos.',
 'Cuidado del medio ambiente y de los recursos naturales como parte del currículo.',
 'Personal docente profesional e idóneo, comprometido con la excelencia académica.',
];

export default function PoliticaInstitucional() {
 return (
 <section id="politica" className="scroll-mt-36 py-16 bg-white px-4 md:px-10">
 <div className="max-w-3xl mx-auto">
 <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Política Institucional</h2>
 <ul className="space-y-4">
 {politicas.map((p, i) => (
 <li key={i} data-aos="fade-up" data-aos-delay={i * 80} className="flex items-start gap-3 text-gray-600 leading-relaxed">
 <CheckCircle2 size={20} className="text-colegio-green shrink-0 mt-0.5"/>
 <span>{p}</span>
 </li>
 ))}
 </ul>
 </div>
 </section>
 );
}
