import React from 'react';
import { ChevronRight } from 'lucide-react';
import AmbientOrbs from '../../../components/AmbientOrbs';
import SuccessCard from '../../../components/SuccessCard';
import { successCases } from '../../../data/successCases';

export default function SuccessCases() {
  return (
    <section className="py-20 bg-white px-4 md:px-10 relative overflow-hidden">
      <AmbientOrbs primary="yellow" secondary="green" />
      <div className="max-w-7xl mx-auto relative">
        <div data-aos="fade-down" className="flex justify-between items-end mb-10 border-b pb-4 border-gray-200">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Casos de Éxito</h2>
          <a href="/casos-exito" className="text-colegio-green font-medium flex items-center hover:underline">
            Ver todos <ChevronRight size={18} className="ml-1" />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {successCases.slice(0, 4).map((item, index) => (
            <SuccessCard key={item.id} item={item} delay={index * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
