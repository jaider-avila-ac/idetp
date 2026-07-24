import React from 'react';

const events = [
 'Feria de Ciencias 2026',
 'Día del Logro Académico',
 'Olimpiadas Deportivas',
 'Festival Cultural IDEPT',
];

export default function UpcomingEvents() {
 return (
 <section className="py-20 px-4 md:px-10 max-w-7xl mx-auto">
 <div data-aos="fade-up" className="text-center">
 <h2 className="text-3xl md:text-4xl font-bold mb-10 text-gray-800">Próximos Eventos</h2>
 </div>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
 <div data-aos="fade-right" className="h-64 md:h-full min-h-[16rem] relative overflow-hidden group">
 <img
 src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=1000&auto=format&fit=crop"
 alt="Estudiantes del IDETP en actividades"
 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
 />
 </div>
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
 {events.map((evt, i) => (
 <div
 key={i}
 data-aos="fade-left"
 data-aos-delay={i * 100}
 className="bg-white p-6 transition-all duration-300 border border-gray-200 border-l-8 border-l-colegio-yellow hover:-translate-y-1 hover:border-colegio-green"
 >
 <h3 className="font-bold text-gray-800 text-lg">{evt}</h3>
 <span className="inline-block bg-colegio-green text-white px-3 py-1 text-xs font-bold mt-3">Próximo</span>
 <p className="text-sm text-gray-500 mt-2">Julio {i + 12}, 2026 - 10:00 AM</p>
 </div>
 ))}
 </div>
 </div>
 </section>
 );
}
