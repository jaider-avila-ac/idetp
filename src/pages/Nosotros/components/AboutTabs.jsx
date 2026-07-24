import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const sections = [
  { id: 'quienes-somos', label: 'Quiénes Somos' },
  { id: 'mision-vision', label: 'Misión y Visión' },
  { id: 'historia', label: 'Historia' },
  { id: 'oferta-academica', label: 'Oferta Académica' },
  { id: 'valores', label: 'Valores' },
  { id: 'filosofia', label: 'Filosofía' },
  { id: 'politica', label: 'Política Institucional' },
  { id: 'simbolos', label: 'Símbolos' },
];

export default function AboutTabs() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-[73px] z-40 bg-white/95 backdrop-blur border-b border-gray-200">
      {/* Escritorio: barra de pestañas horizontal */}
      <div className="hidden md:block max-w-6xl mx-auto px-4 md:px-10 overflow-x-auto">
        <ul className="flex gap-2 py-3 whitespace-nowrap text-sm">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="inline-block px-4 py-2 text-gray-600 font-medium hover:bg-colegio-green hover:text-white transition-colors"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Móvil: acordeón de secciones, colapsado por defecto */}
      <div className="md:hidden px-4">
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="w-full flex items-center justify-between py-3 text-sm font-bold text-colegio-green"
        >
          Secciones de esta página
          <ChevronDown size={18} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              {sections.map((s) => (
                <li key={s.id} className="border-t border-gray-100">
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-sm text-gray-600 font-medium hover:text-colegio-green transition-colors"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
