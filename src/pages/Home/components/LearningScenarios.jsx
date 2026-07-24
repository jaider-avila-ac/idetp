import React from 'react';
import { Play } from 'lucide-react';

const scenarios = ['Aulas Inteligentes', 'Laboratorios', 'Zonas Verdes', 'Salas de Innovación'];

export default function LearningScenarios() {
  return (
    <section className="bg-white py-20 px-4 md:px-10 relative">
      <div data-aos="fade-up" className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">Conoce Nuestros Escenarios</h2>
        <p className="text-gray-500 mb-10 max-w-2xl mx-auto">Un entorno moderno diseñado para potenciar el aprendizaje y la creatividad.</p>

        <div data-aos="flip-up" className="relative w-full aspect-video bg-gray-900 rounded-3xl shadow-2xl overflow-hidden group cursor-pointer">
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500 flex flex-col items-center justify-center text-white z-10">
            <div className="bg-white/20 backdrop-blur-md rounded-full p-6 group-hover:scale-110 group-hover:bg-colegio-yellow transition-all duration-300">
              <Play size={48} className="fill-white ml-1" />
            </div>
            <p className="mt-6 text-xl font-medium tracking-wide">Reproducir video institucional</p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop"
            alt="Escenario"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {scenarios.map((text, i) => (
            <div
              key={i}
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className="bg-gray-50 h-24 rounded-xl shadow-sm border border-gray-200 flex items-center justify-center font-medium text-gray-600 text-center px-2 hover:bg-colegio-green hover:text-white transition-all duration-300 hover:-translate-y-1"
            >
              {text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
