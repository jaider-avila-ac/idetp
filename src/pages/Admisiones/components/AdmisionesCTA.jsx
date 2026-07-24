import React from 'react';
import { ExternalLink, Phone, Mail } from 'lucide-react';

export default function AdmisionesCTA() {
 return (
 <section className="py-16 px-4 md:px-10 max-w-4xl mx-auto text-center">
 <h2 className="text-2xl font-bold text-gray-800 mb-3">Preinscripción en línea</h2>
 <p className="text-gray-500 mb-8 max-w-xl mx-auto">
 Diligencia tu formulario de preinscripción directamente en la plataforma oficial SIAN del instituto.
 </p>
 <a
 href="https://cloud.sian365.co/evardoturizo/preinscripcionsian.aspx"
 target="_blank"
 rel="noopener noreferrer"
 className="inline-flex items-center gap-2 bg-colegio-yellow hover:bg-colegio-yellow-dark text-white font-semibold px-8 py-3 transition-all duration-300 hover:scale-105"
 >
 Ir a Preinscripción SIAN <ExternalLink size={18} />
 </a>
 <div className="flex flex-col sm:flex-row justify-center gap-6 mt-10 text-gray-500 text-sm">
 <span className="flex items-center justify-center gap-2">
 <Phone size={16} className="text-colegio-green"/> 605-3569707 - 3163861684
 </span>
 <span className="flex items-center justify-center gap-2">
 <Mail size={16} className="text-colegio-green"/> evardoturizo@hotmail.com
 </span>
 </div>
 </section>
 );
}
