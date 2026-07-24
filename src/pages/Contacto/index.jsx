import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import LocationCard from './components/LocationCard';

export default function Contacto() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <section className="py-20 px-10 max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-colegio-green mb-10 text-center">Contáctanos</h1>
        <LocationCard />
      </section>
      <Footer />
    </div>
  );
}
