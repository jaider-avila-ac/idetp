import React from 'react';
import { Laptop2 } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import MagazineSection from './components/MagazineSection';
import ResourceGrid from './components/ResourceGrid';

export default function RecursosDigitales() {
 return (
 <div className="bg-white min-h-screen">
 <Navbar />
 <section className="relative py-16 px-4 md:px-10 text-center overflow-hidden">
 <img
 src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=1600&auto=format&fit=crop"
 alt="Recursos digitales IDETP"
 className="absolute inset-0 w-full h-full object-cover"
 />
 <div className="absolute inset-0 bg-colegio-green/85"></div>
 <div className="relative z-10 text-white">
 <Laptop2 size={40} className="mx-auto mb-4"/>
 <h1 className="text-4xl font-bold mb-3">Recursos Digitales</h1>
 <p className="text-white/85 max-w-2xl mx-auto leading-relaxed">
 Plataformas y herramientas oficiales para estudiantes, docentes y padres de familia.
 </p>
 </div>
 </section>
 <MagazineSection />
      <ResourceGrid />
 <Footer />
 </div>
 );
}
