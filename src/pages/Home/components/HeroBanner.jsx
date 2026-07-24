import React from 'react';
import { ChevronRight, CalendarCheck } from 'lucide-react';

export default function HeroBanner() {
 return (
 <section className="relative w-full min-h-[520px] flex items-center overflow-hidden">
 <img
 src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop"
 alt="Estudiantes del IDETP"
 className="absolute inset-0 w-full h-full object-cover"
 />
 <div className="absolute inset-0 bg-colegio-green/85"></div>

 <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-10 py-24 w-full">
 <div data-aos="fade-right" className="max-w-2xl">
 <span className="inline-flex items-center gap-2 bg-colegio-red text-white text-xs font-bold px-4 py-1.5 uppercase tracking-wider">
 <CalendarCheck size={14} /> Admisiones Abiertas
 </span>
 <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-6 leading-tight">
 Educación con propósito, futuro con valores
 </h1>
 <p className="text-white/90 text-lg mt-6 max-w-lg leading-relaxed">
 Desde 1978 formando estudiantes íntegros y preparados para los retos del mañana.
 </p>
 <div className="flex flex-wrap gap-4 mt-8">
 <a
 href="/admisiones"
 className="bg-colegio-yellow hover:bg-colegio-yellow-dark text-white font-semibold px-8 py-3 transition-all duration-300 hover:scale-105 flex items-center gap-2"
 >
 Proceso de Admisión <ChevronRight size={18} />
 </a>
 <a
 href="/nosotros"
 className="bg-white/10 backdrop-blur-sm border border-white/40 hover:bg-white/20 text-white font-semibold px-8 py-3 transition-all duration-300"
 >
 Conócenos
 </a>
 </div>
 </div>
 </div>
 </section>
 );
}
