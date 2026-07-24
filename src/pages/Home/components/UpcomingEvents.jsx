import React from 'react';
import { CalendarDays } from 'lucide-react';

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
        <div data-aos="fade-right" className="bg-gray-200 h-64 md:h-full min-h-[16rem] rounded-2xl flex items-center justify-center text-gray-400 shadow-inner relative overflow-hidden group">
          <CalendarDays size={40} className="group-hover:scale-110 transition-transform duration-500" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {events.map((evt, i) => (
            <div
              key={i}
              data-aos="fade-left"
              data-aos-delay={i * 100}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-l-8 border-colegio-yellow hover:-translate-y-1"
            >
              <h3 className="font-bold text-gray-800 text-lg">{evt}</h3>
              <span className="inline-block bg-colegio-green/10 text-colegio-green px-3 py-1 rounded-full text-xs font-bold mt-3">Próximo</span>
              <p className="text-sm text-gray-500 mt-2">Julio {i + 12}, 2026 - 10:00 AM</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
