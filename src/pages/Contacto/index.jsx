import React from 'react';
import { Mail } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import LocationCard from './components/LocationCard';

export default function Contacto() {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />

      <section className="relative py-16 px-4 md:px-10 text-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1600&auto=format&fit=crop"
          alt="Contacto IDETP"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-colegio-green/85"></div>
        <div className="relative z-10 text-white">
          <Mail size={40} className="mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-3">Contáctanos</h1>
          <p className="text-white/85 max-w-2xl mx-auto leading-relaxed">
            Escríbenos, llámanos o visítanos en nuestra sede en La Esmeralda, Barranquilla.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 md:px-10 max-w-5xl mx-auto">
        <LocationCard />
      </section>

      <Footer />
    </div>
  );
}
