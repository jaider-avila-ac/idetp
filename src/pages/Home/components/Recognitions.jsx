import React from 'react';
import { Trophy, Medal, ScrollText, Sparkles, ShieldCheck, Star } from 'lucide-react';

const recognitions = [
  { icon: Trophy, label: 'Excelencia' },
  { icon: Medal, label: 'Calidad' },
  { icon: ScrollText, label: 'Acreditación' },
  { icon: Sparkles, label: 'Innovación' },
  { icon: ShieldCheck, label: 'Liderazgo' },
  { icon: Star, label: 'Reconocimiento' },
];

export default function Recognitions() {
  return (
    <section className="py-20 bg-gray-50 px-4 md:px-10 border-y border-gray-200">
      <div className="max-w-6xl mx-auto text-center">
        <div data-aos="fade-down">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">Reconocimientos y Certificaciones</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 justify-items-center">
          {recognitions.map((item, i) => (
            <div
              key={i}
              data-aos="zoom-in"
              data-aos-delay={i * 100}
              className="w-28 h-28 bg-white rounded-full shadow-xl border-2 border-gray-100 flex flex-col items-center justify-center hover:border-colegio-green hover:scale-110 hover:-rotate-6 transition-all duration-300 cursor-pointer"
            >
              <item.icon size={28} className="text-colegio-yellow" />
              <span className="text-[10px] text-gray-400 mt-2 font-bold">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
