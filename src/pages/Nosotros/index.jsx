import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import MissionVisionCards from './components/MissionVisionCards';

export default function Nosotros() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <section className="py-20 px-10 max-w-5xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-colegio-green mb-10">Sobre Nosotros</h1>
        <MissionVisionCards />
      </section>
      <Footer />
    </div>
  );
}
