import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

// Ids ya mostrados en esta carga de página (memoria, no persistida): se
// reinician con cada recarga completa, pero se mantienen entre navegaciones
// internas de React Router, así que cada pop-up solo se muestra una vez por
// carga real de la página. Un Set permite tener varios pop-ups (distintos
// "id") sin que se pisen entre sí.
const shownIds = new Set();

export default function PromoPopup({ id = 'promo', image, alt, href, delay = 1200 }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (shownIds.has(id)) return;
    const timer = setTimeout(() => {
      setOpen(true);
      shownIds.add(id);
    }, delay);
    return () => clearTimeout(timer);
  }, [id, delay]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 240 }}
            className="relative max-w-3xl w-full max-h-[90vh] border-2 border-white"
          >
            <button
              onClick={close}
              aria-label="Cerrar anuncio"
              className="absolute -top-4 -right-4 bg-colegio-yellow hover:bg-colegio-yellow-dark text-white w-10 h-10 flex items-center justify-center z-10 border-2 border-white transition-colors duration-300"
            >
              <X size={20} />
            </button>

            <a href={href} onClick={close} className="block">
              <img
                src={image}
                alt={alt}
                className="w-full h-auto max-h-[90vh] object-contain block"
              />
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
