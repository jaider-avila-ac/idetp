import React from 'react';
import { Sparkles, Scale, Heart, Dumbbell, Smile, Brain, Building2 } from 'lucide-react';

const valores = [
 { icon: Sparkles, label: 'Espirituales' },
 { icon: Scale, label: 'Éticos' },
 { icon: Heart, label: 'Morales' },
 { icon: Dumbbell, label: 'Físicos' },
 { icon: Smile, label: 'Emocionales' },
 { icon: Brain, label: 'Intelectuales' },
 { icon: Building2, label: 'Institucionales' },
];

export default function Valores() {
 return (
 <section id="valores" className="scroll-mt-36 py-16 bg-white px-4 md:px-10">
 <div className="max-w-4xl mx-auto text-center">
 <h2 className="text-3xl font-bold text-gray-800 mb-4">Valores Institucionales</h2>
 <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto mb-10">
 Entendemos los valores como principios generadores de actitudes que impulsan a cada estudiante a
 proyectarse a sí mismo. Los cultivamos desde siete dimensiones:
 </p>
 <div className="flex flex-wrap justify-center gap-4">
 {valores.map((v, i) => (
 <div
 key={i}
 data-aos="zoom-in"
 data-aos-delay={i * 80}
 className="flex items-center gap-2 bg-colegio-green text-white font-medium px-5 py-3 hover:bg-colegio-green-dark transition-colors duration-300 cursor-default"
 >
 <v.icon size={18} />
 {v.label}
 </div>
 ))}
 </div>
 </div>
 </section>
 );
}
