import React from 'react';
import { ChevronRight } from 'lucide-react';
import AmbientOrbs from '../../../components/AmbientOrbs';
import NewsCard from '../../../components/NewsCard';
import { newsItems } from '../../../data/newsItems';

export default function NewsSection() {
  return (
    <section className="py-20 px-4 md:px-10 max-w-7xl mx-auto relative">
      <AmbientOrbs primary="green" secondary="yellow" />
      <div data-aos="fade-right" className="flex justify-between items-end mb-10 border-b pb-4 border-gray-200 relative">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Noticias Destacadas</h2>
        <a href="/noticias" className="text-colegio-green font-medium flex items-center hover:underline">
          Ver todas <ChevronRight size={18} className="ml-1" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {newsItems.slice(0, 4).map((item) => (
          <NewsCard key={item.id} item={item} delay={item.id * 100} />
        ))}
      </div>
    </section>
  );
}
