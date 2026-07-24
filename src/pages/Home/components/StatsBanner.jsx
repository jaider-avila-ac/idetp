import React from 'react';

const stats = [
  { value: '+600', label: 'Egresados' },
  { value: '+50', label: 'Docentes Altamente Calificados' },
  { value: '50000', label: 'MTS de Infraestructura' },
  { value: '+30', label: 'Aulas de Clase 100% Adecuadas' },
];

export default function StatsBanner() {
  return (
    <section className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-20 px-4 md:px-10 flex flex-col md:flex-row justify-between items-center shadow-lg mt-6 relative overflow-hidden">
      <div className="absolute -top-10 -left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="text-center md:text-left mb-8 md:mb-0 relative z-10">
        <div data-aos="zoom-in" data-aos-duration="1500" className="text-8xl font-extrabold mb-2">30</div>
        <p data-aos="fade-up" data-aos-delay="200" className="text-2xl font-medium">Años de Experiencia</p>
        <p data-aos="fade-up" data-aos-delay="400" className="text-green-100 mt-2 max-w-xs leading-relaxed">
          Estableciendo las bases para una educación integral de excelencia.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-x-12 gap-y-6 text-center border-t md:border-t-0 md:border-l border-white/20 pt-6 md:pt-0 md:pl-10 w-full md:w-auto">
        {stats.map((stat, i) => (
          <div key={i} data-aos="fade-left" data-aos-delay={(i + 1) * 100} className="hover:scale-110 transition-transform">
            <span className="text-4xl font-bold">{stat.value}</span>
            <p className="text-xs text-white/80 uppercase tracking-wider">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
