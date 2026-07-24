import React from 'react';
import { BookOpen, Users, Calendar, Heart, Library, Radio } from 'lucide-react';

const links = [
  { icon: BookOpen, text: 'Ofertas Académicas' },
  { icon: Users, text: 'Admisiones y Reglamentos' },
  { icon: Calendar, text: 'Calendario Académico' },
  { icon: Heart, text: 'Bienestar Institucional' },
  { icon: Radio, text: 'Una Aventura Hacia Las Comunicaciones' },
  { icon: Library, text: 'Biblioteca Virtual' },
];

export default function QuickLinks() {
  return (
    <section className="bg-white py-10 px-4 md:px-10 max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-6 gap-6 text-center shadow-sm rounded-b-3xl relative -mb-10 z-10">
      {links.map((item, index) => (
        <div
          key={index}
          data-aos="fade-up"
          data-aos-delay={index * 100}
          className="bg-gray-50 p-6 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-100 flex flex-col items-center group hover:-translate-y-2"
        >
          <div className="bg-colegio-yellow w-14 h-14 rounded-full flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform duration-300">
            <item.icon size={26} />
          </div>
          <h3 className="font-bold text-gray-800 text-sm group-hover:text-colegio-green transition-colors">{item.text}</h3>
        </div>
      ))}
    </section>
  );
}
