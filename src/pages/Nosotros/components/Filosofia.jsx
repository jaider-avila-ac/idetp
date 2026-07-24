import React from 'react';
import { FlaskConical, Sprout, Users, HandHeart, Globe2 } from 'lucide-react';

const pilares = [
 {
 icon: FlaskConical,
 title: 'Formación científica y humanista',
 text: 'Desarrollar una mentalidad investigativa que permita discernir críticamente el entorno natural y social.',
 },
 {
 icon: Sprout,
 title: 'Realización del potencial',
 text: 'Estructurar experiencias de aprendizaje que eleven a los estudiantes hacia la plena realización de sus propias capacidades.',
 },
 {
 icon: Users,
 title: 'Participación social',
 text: 'Formar personas capaces de tomar decisiones con sentido de responsabilidad, libertad y dignidad.',
 },
 {
 icon: HandHeart,
 title: 'Transformación social',
 text: 'Formar jóvenes con sensibilidad humana, cultural y ética que combinen el análisis científico con el servicio comunitario.',
 },
 {
 icon: Globe2,
 title: 'Identidad cultural',
 text: 'Reapropiarse de símbolos y contenidos culturales que reflejen valores universales, nacionales y regionales.',
 },
];

export default function Filosofia() {
 return (
 <section id="filosofia" className="scroll-mt-36 py-16 bg-white px-4 md:px-10">
 <div className="max-w-3xl mx-auto">
 <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">Filosofía Institucional</h2>
 <p className="text-gray-600 leading-relaxed text-center mb-10">
 Buscamos formar un ser humano que combine el humanismo con la ciencia y la tecnología, con una
 manera de vivir acorde a la era del conocimiento.
 </p>
 <div className="space-y-5">
 {pilares.map((p, i) => (
 <div key={i} data-aos="fade-up" data-aos-delay={i * 100} className="flex gap-4 bg-white p-5 border border-gray-200">
 <div className="bg-colegio-yellow text-white w-11 h-11 flex items-center justify-center shrink-0">
 <p.icon size={20} />
 </div>
 <div>
 <h3 className="font-bold text-gray-800">{p.title}</h3>
 <p className="text-gray-500 text-sm mt-1 leading-relaxed">{p.text}</p>
 </div>
 </div>
 ))}
 </div>
 </div>
 </section>
 );
}
