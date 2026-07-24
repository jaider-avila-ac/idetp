import React from 'react';
import { FileStack } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import DocumentsList from './components/DocumentsList';

export default function Documentos() {
 return (
 <div className="bg-white min-h-screen">
 <Navbar />
 <section className="relative py-16 px-4 md:px-10 text-center overflow-hidden">
 <img
 src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1600&auto=format&fit=crop"
 alt="Documentos institucionales IDETP"
 className="absolute inset-0 w-full h-full object-cover"
 />
 <div className="absolute inset-0 bg-colegio-green/85"></div>
 <div className="relative z-10 text-white">
 <FileStack size={40} className="mx-auto mb-4"/>
 <h1 className="text-4xl font-bold mb-3">Documentos Institucionales</h1>
 <p className="text-white/85 max-w-2xl mx-auto leading-relaxed">
 Consulta los documentos oficiales que rigen la vida académica y de convivencia del instituto.
 </p>
 </div>
 </section>
 <DocumentsList />
 <Footer />
 </div>
 );
}
