import React from 'react';
import { GraduationCap } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import AmbientOrbs from '../../components/AmbientOrbs';
import SuccessCard from '../../components/SuccessCard';
import { successCases } from '../../data/successCases';

export default function CasosExito() {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />

      <section className="relative py-16 px-4 md:px-10 text-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=1600&auto=format&fit=crop"
          alt="Casos de éxito del IDETP"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-colegio-green/85"></div>
        <div className="relative z-10 text-white">
          <GraduationCap size={40} className="mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-3">Casos de Éxito</h1>
          <p className="text-white/85 max-w-2xl mx-auto leading-relaxed">
            Testimonios de egresados, estudiantes, docentes y familias que hacen parte de la comunidad IDETP.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 md:px-10 max-w-7xl mx-auto relative overflow-hidden">
        <AmbientOrbs primary="yellow" secondary="green" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {successCases.map((item, index) => (
            <SuccessCard key={item.id} item={item} delay={(index % 4) * 100} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
