import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import logo from '../assets/logo-header-idetp.png';

const links = [
  { href: '/', label: 'Inicio' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/admisiones', label: 'Admisiones' },
  { href: '/documentos', label: 'Documentos Institucionales' },
  { href: '/recursos-digitales', label: 'Recursos Digitales' },
  { href: '/contacto', label: 'Contacto' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-white py-4 px-6 md:px-10 flex justify-between items-center sticky top-0 z-50 w-full">

      {/* LOGO MÁS PEQUEÑO Y CON ENLACE A INICIO */}
      <a href="/" className="flex items-center cursor-pointer hover:opacity-80 transition-opacity">
        <img
          src={logo}
          alt="Logo IDETP"
          className="h-12 md:h-14 w-auto object-contain"
        />
      </a>

      {/* MENÚ DE NAVEGACIÓN (escritorio) */}
      <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium text-sm lg:text-base">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="hover:text-colegio-green transition-colors">
            {link.label}
          </a>
        ))}

        {/* PORTAL VIRTUAL - Boletines de calificaciones (SistemaSC3) */}
        <a
          href="https://www.sistemasc3.com/diamantePadres/index.php?clave=ETP"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold text-sm px-6 py-2 transition-all"
        >
          Portal Virtual
        </a>
      </nav>

      {/* Botón menú móvil */}
      <button
        onClick={() => setMobileOpen((v) => !v)}
        aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={mobileOpen}
        className="md:hidden bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 transition-colors"
      >
        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Panel de menú móvil */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 right-0 bg-white border-t-2 border-colegio-green flex flex-col"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-6 py-4 border-b border-gray-100 text-gray-700 font-medium hover:bg-colegio-green hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://www.sistemasc3.com/diamantePadres/index.php?clave=ETP"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="px-6 py-4 text-colegio-green font-bold hover:bg-colegio-green hover:text-white transition-colors"
            >
              Portal Virtual
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
