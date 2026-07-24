import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t py-16 px-4 md:px-10 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-colegio-yellow via-colegio-red to-colegio-green"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Información de contacto */}
        <div className="flex flex-col items-start space-y-6">
          <h2 className="text-3xl font-bold text-colegio-green tracking-tight">IDEPT</h2>
          <div className="space-y-4 text-gray-600">
            <p className="flex items-start gap-4 bg-gray-50 p-3 rounded-lg w-full">
              <MapPin className="mt-1 shrink-0 text-colegio-yellow" size={24} />
              <span>Carrera 13 No 84-14 La Esmeralda</span>
            </p>
            <p className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg w-full">
              <Phone className="shrink-0 text-colegio-yellow" size={24} /> 
              <span>605-3569707 - 3163861684</span>
            </p>
            <p className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg w-full">
              <Mail className="shrink-0 text-colegio-yellow" size={24} /> 
              <span>evardoturizo@hotmail.com</span>
            </p>
          </div>
        </div>

        {/* Formulario */}
        <div className="bg-gray-50 p-6 md:p-8 rounded-2xl shadow-inner border border-gray-100 relative">
           <h3 className="text-xl font-bold mb-6 text-gray-800">Escríbenos</h3>
           <form className="space-y-4">
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <input type="text" placeholder="Nombre" className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-colegio-green bg-white transition-shadow shadow-sm hover:shadow-md" />
               <input type="text" placeholder="Apellidos" className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-colegio-green bg-white transition-shadow shadow-sm hover:shadow-md" />
             </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <input type="tel" placeholder="Celular" className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-colegio-green bg-white transition-shadow shadow-sm hover:shadow-md" />
               <input type="email" placeholder="Correo electrónico" className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-colegio-green bg-white transition-shadow shadow-sm hover:shadow-md" />
             </div>
             <input type="text" placeholder="Empresa / Institución" className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-colegio-green bg-white transition-shadow shadow-sm hover:shadow-md" />
             <textarea placeholder="¿En qué podemos ayudarte?" rows="3" className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-colegio-green bg-white transition-shadow shadow-sm hover:shadow-md resize-none"></textarea>
             
             <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2">
               <p className="text-xs text-gray-500 text-center sm:text-left leading-relaxed">
                 Al presionar enviar estás aceptando nuestra <a href="#" className="underline text-colegio-green font-medium">política de privacidad</a>.
               </p>
               <button className="bg-colegio-green text-white px-8 py-3 rounded-full font-semibold hover:bg-green-600 hover:scale-105 transition-all duration-300 shadow-lg w-full sm:w-auto">
                 Enviar mensaje
               </button>
             </div>
           </form>
        </div>
      </div>
    </footer>
  );
}