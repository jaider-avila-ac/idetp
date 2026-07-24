import React from 'react';
import { ChevronRight, Newspaper } from 'lucide-react';

const news = [1, 2, 3, 4];

export default function NewsSection() {
  return (
    <section className="py-20 px-4 md:px-10 max-w-7xl mx-auto">
      <div data-aos="fade-right" className="flex justify-between items-end mb-10 border-b pb-4 border-gray-200">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Noticias Destacadas</h2>
        <a href="#" className="text-colegio-green font-medium flex items-center hover:underline">
          Ver todas <ChevronRight size={18} className="ml-1" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {news.map((i) => (
          <div
            key={i}
            data-aos="fade-up"
            data-aos-delay={i * 100}
            className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 group border border-gray-100"
          >
            <div className="bg-gray-200 h-40 w-full relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center text-gray-400 group-hover:scale-110 transition-transform duration-500">
                <Newspaper size={32} />
              </div>
            </div>
            <div className="p-6">
              <span className="text-xs font-bold text-colegio-yellow uppercase tracking-wider">Novedades</span>
              <h3 className="font-bold text-gray-800 text-xl mt-2 mb-3 group-hover:text-colegio-green transition-colors">Título Noticia {i}</h3>
              <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">Descubre las últimas novedades y logros de nuestra institución educativa.</p>
              <div className="mt-4 flex justify-between items-center text-sm font-medium text-colegio-green">
                <span>Leer más →</span>
                <span className="text-gray-300 text-xs">12 Jul 2026</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
