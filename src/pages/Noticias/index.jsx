import React from 'react';
import { Newspaper } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import AmbientOrbs from '../../components/AmbientOrbs';
import NewsCard from '../../components/NewsCard';
import { newsItems } from '../../data/newsItems';

export default function Noticias() {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />

      <section className="relative py-16 px-4 md:px-10 text-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1600&auto=format&fit=crop"
          alt="Noticias del IDETP"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-colegio-green/85"></div>
        <div className="relative z-10 text-white">
          <Newspaper size={40} className="mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-3">Noticias</h1>
          <p className="text-white/85 max-w-2xl mx-auto leading-relaxed">
            Las últimas novedades y logros de la comunidad educativa del Instituto Distrital Evardo Turizo Palencia.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 md:px-10 max-w-7xl mx-auto relative">
        <AmbientOrbs primary="green" secondary="yellow" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {newsItems.map((item, index) => (
            <NewsCard key={item.id} item={item} delay={(index % 4) * 100} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
