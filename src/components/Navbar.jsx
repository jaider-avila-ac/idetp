import React from 'react';
import logo from '../assets/IDETP.png'; 

export default function Navbar() {
  return (
    <header className="bg-white shadow-md py-4 px-6 md:px-10 flex justify-between items-center sticky top-0 z-50 w-full">
      
      {/* LOGO MÁS PEQUEÑO Y CON ENLACE A INICIO */}
      <a href="/" className="flex items-center cursor-pointer hover:opacity-80 transition-opacity">
        <img 
          src={logo} 
          alt="Logo IDETP" 
          className="h-12 md:h-14 w-auto object-contain" 
        />
      </a>
      
      {/* MENÚ DE NAVEGACIÓN ACTUALIZADO (Sin el enlace "Inicio") */}
      <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium text-sm lg:text-base">
        {/* Se eliminó el enlace <a href="/">Inicio</a> porque ya lo hace el logo */}
        
        <a href="/nosotros" className="hover:text-colegio-green transition-colors">Nosotros</a>
        
        <a href="#" className="hover:text-colegio-green transition-colors">Documentos Institucionales</a>
        
        <a href="#" className="hover:text-colegio-green transition-colors">Recursos Digitales</a>
        
        <a href="/contacto" className="hover:text-colegio-green transition-colors">Contacto</a>
        
        {/* PORTAL VIRTUAL - CÍRCULO GRIS */}
        <a href="#" className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold text-sm px-6 py-2 rounded-full transition-all shadow-sm hover:shadow-md">
          Portal Virtual
        </a>
      </nav>
      
      {/* Botón menú móvil (opcional) */}
      <button className="md:hidden bg-gray-100 text-gray-700 p-2 rounded-full">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
      </button>
    </header>
  );
}