import React from 'react';
import { Music } from 'lucide-react';
import escudo from '../../../assets/logo-escudo-idetp.png';

export default function Simbolos() {
  return (
    <section id="simbolos" className="scroll-mt-36 py-16 bg-white px-4 md:px-10">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">Símbolos Institucionales</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div data-aos="fade-right" className="border-2 border-gray-200">
            <div className="bg-colegio-green h-2"></div>
            <div className="p-8 text-center">
              <img src={escudo} alt="Escudo IDETP" className="h-24 w-auto object-contain mx-auto mb-4" />
              <h3 className="font-bold text-gray-800 text-lg mb-2">Escudo</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Representa la identidad del Instituto Distrital Evardo Turizo Palencia y acompaña los actos
                oficiales de la comunidad educativa.
              </p>
            </div>
          </div>
          <div data-aos="fade-left" className="border-2 border-gray-200">
            <div className="bg-colegio-yellow h-2"></div>
            <div className="p-8 text-center">
              <Music className="text-colegio-yellow mx-auto mb-4" size={40} />
              <h3 className="font-bold text-gray-800 text-lg mb-2">Himno "Soy Evardista"</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Compuesto por Hisnardo Díaz Castillo y adoptado mediante Resolución Rectoral No. 005 de 2014,
                expresa el aprendizaje continuo, el servicio comunitario y el desarrollo integral evardista.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
