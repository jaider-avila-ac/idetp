import React from 'react';
import { ClipboardCheck } from 'lucide-react';

export default function AdmisionesHero() {
 return (
 <section className="relative py-16 px-4 md:px-10 text-center overflow-hidden">
 <img
 src="https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1600&auto=format&fit=crop"
 alt="Proceso de admisión IDETP"
 className="absolute inset-0 w-full h-full object-cover"
 />
 <div className="absolute inset-0 bg-colegio-green/85"></div>
 <div className="relative z-10 text-white">
 <ClipboardCheck size={40} className="mx-auto mb-4"/>
 <h1 className="text-4xl font-bold mb-3">Admisiones</h1>
 <p className="text-white/85 max-w-2xl mx-auto leading-relaxed">
 Estos son los documentos y requisitos que necesitas para iniciar el proceso de inscripción en el
 Instituto Distrital Evardo Turizo Palencia.
 </p>
 </div>
 </section>
 );
}
