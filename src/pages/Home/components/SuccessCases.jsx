import React from 'react';
import { GraduationCap } from 'lucide-react';

const cases = [1, 2, 3, 4];

export default function SuccessCases() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50 px-4 md:px-10 relative">
      <div className="max-w-7xl mx-auto">
        <div data-aos="fade-down" className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-gray-800">Casos de Éxito</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {cases.map((i) => (
            <div
              key={i}
              data-aos="zoom-in"
              data-aos-delay={i * 100}
              className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 h-56 flex items-center justify-center text-gray-400 border-b-4 border-colegio-yellow group relative"
            >
              <div className="absolute inset-0 bg-colegio-yellow opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              <div className="z-10 text-center">
                <GraduationCap size={40} className="mx-auto mb-2 text-gray-400 group-hover:text-colegio-green transition-colors" />
                <p className="font-bold text-gray-700 group-hover:text-colegio-green">Caso Éxito {i}</p>
                <p className="text-xs text-gray-400 mt-1">Testimonio destacado</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
