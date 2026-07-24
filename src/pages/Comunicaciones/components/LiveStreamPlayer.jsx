import React from 'react';
import { Radio } from 'lucide-react';

export default function LiveStreamPlayer() {
  return (
    <section className="relative bg-black">
      <div className="relative w-full aspect-video max-h-[70vh] mx-auto overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30"></div>

        <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 bg-colegio-red text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5">
          <span className="w-2 h-2 bg-white animate-pulse"></span>
          Próximamente en vivo
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 text-white max-w-2xl">
          <span className="inline-flex items-center gap-2 text-colegio-yellow text-xs font-bold uppercase tracking-wider mb-2">
            <Radio size={14} /> Comunicaciones IDETP
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            Aquí transmitiremos en vivo los eventos institucionales
          </h1>
          <p className="text-white/80 text-sm mt-3 max-w-lg leading-relaxed">
            Actos cívicos, izadas de bandera y eventos especiales del Instituto Distrital Evardo Turizo Palencia,
            en directo desde este espacio.
          </p>
        </div>
      </div>
    </section>
  );
}
