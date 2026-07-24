import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import logo from '../assets/logo-header-idetp.png';

export default function Footer() {
 return (
 <footer className="bg-white border-t py-16 px-4 md:px-10 relative overflow-hidden">
 <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-colegio-yellow via-colegio-red to-colegio-green"></div>

 <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

 {/* Información de contacto */}
 <div className="flex flex-col items-start space-y-6">
 <img src={logo} alt="IDETP - Un lugar para tí" className="h-16 w-auto object-contain"/>
 <div className="space-y-4 text-gray-600">
 <p className="flex items-start gap-4 bg-white p-3 w-full">
 <MapPin className="mt-1 shrink-0 text-colegio-yellow" size={24} />
 <span>Carrera 13 No 84-14 La Esmeralda</span>
 </p>
 <p className="flex items-center gap-4 bg-white p-3 w-full">
 <Phone className="shrink-0 text-colegio-yellow" size={24} /> 
 <span>605-3569707 - 3163861684</span>
 </p>
 <p className="flex items-center gap-4 bg-white p-3 w-full">
 <Mail className="shrink-0 text-colegio-yellow" size={24} /> 
 <span>evardoturizo@hotmail.com</span>
 </p>
 </div>
 </div>

 {/* Formulario */}
 <div className="bg-white p-6 md:p-8 border border-gray-200 relative">
 <h3 className="text-xl font-bold mb-6 text-gray-800">Escríbenos</h3>
 <form className="space-y-4">
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
 <input type="text" placeholder="Nombre" className="w-full p-3 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-colegio-green bg-white"/>
 <input type="text" placeholder="Apellidos" className="w-full p-3 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-colegio-green bg-white"/>
 </div>
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
 <input type="tel" placeholder="Celular" className="w-full p-3 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-colegio-green bg-white"/>
 <input type="email" placeholder="Correo electrónico" className="w-full p-3 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-colegio-green bg-white"/>
 </div>
 <input type="text" placeholder="Empresa / Institución" className="w-full p-3 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-colegio-green bg-white"/>
 <textarea placeholder="¿En qué podemos ayudarte?" rows="3" className="w-full p-3 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-colegio-green bg-white resize-none"></textarea>
 
 <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2">
 <p className="text-xs text-gray-500 text-center sm:text-left leading-relaxed">
 Al presionar enviar estás aceptando nuestra <a href="/nosotros#politica" className="underline text-colegio-green font-medium">política institucional</a>.
 </p>
 <button className="bg-colegio-green text-white px-8 py-3 font-semibold hover:bg-colegio-green-dark hover:scale-105 transition-all duration-300 w-full sm:w-auto">
 Enviar mensaje
 </button>
 </div>
 </form>
 </div>
 </div>

 <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-gray-100 text-center">
 <p className="text-xs text-gray-400">
 Desarrollado por{' '}
 <a
 href="https://brandingcol.com/"
 target="_blank"
 rel="noopener noreferrer"
 className="font-medium text-gray-500 hover:text-colegio-green transition-colors"
 >
 BrandingCol
 </a>
 {' '}| Jaider Avila
 </p>
 </div>
 </footer>
 );
}