import React from 'react';
import { MapPin } from 'lucide-react';

export default function QuienesSomos() {
 return (
 <section id="quienes-somos" className="scroll-mt-36 py-16 px-4 md:px-10 max-w-6xl mx-auto">
 <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
 <div data-aos="fade-right" className="overflow-hidden h-72 md:h-96 order-2 md:order-1">
 <img
 src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1200&auto=format&fit=crop"
 alt="Comunidad educativa del IDETP"
 className="w-full h-full object-cover"
 />
 </div>
 <div data-aos="fade-left" className="text-center md:text-left order-1 md:order-2">
 <span className="inline-block bg-colegio-yellow text-white font-bold text-xs uppercase tracking-wider px-4 py-1.5 mb-4">
 Instituto Distrital Evardo Turizo Palencia
 </span>
 <h1 className="text-4xl font-bold text-gray-800 mb-4">Quiénes Somos</h1>
 <p className="text-2xl text-colegio-green font-medium italic mb-6">"Un lugar para ti"</p>
 <p className="text-gray-600 leading-relaxed">
 Institución educativa oficial ubicada en el sur-occidente de Barranquilla, en el barrio La Esmeralda.
 Atendemos a niños y jóvenes de los sectores populares de la ciudad con una oferta educativa que va
 desde Preescolar hasta Secundaria, formando estudiantes en lo académico y en lo humano.
 </p>
 <p className="flex items-center justify-center md:justify-start gap-2 text-gray-500 text-sm mt-6">
 <MapPin size={16} className="text-colegio-green"/>
 Carrera 13 No 84-14, La Esmeralda, Barranquilla
 </p>
 </div>
 </div>
 </section>
 );
}
