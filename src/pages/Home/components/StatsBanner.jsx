import React from 'react';
import CountUp from '../../../components/CountUp';

const stats = [
  { target: 1000, prefix: '+', label: 'Estudiantes Activos' },
  { target: 2, label: 'Jornadas: Mañana y Tarde' },
  { target: 3, label: 'Niveles: Preescolar, Primaria y Secundaria' },
  { target: 1978, label: 'Año de Fundación' },
];

export default function StatsBanner() {
  return (
    <section className="bg-colegio-green text-white py-20 px-4 md:px-10 mt-6 relative overflow-hidden">
      <div className="absolute -top-10 -left-10 w-64 h-64 bg-white/5 blur-3xl animate-pulse"></div>
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center relative z-10">
        <div className="text-center md:text-left mb-8 md:mb-0">
          <div data-aos="zoom-in" data-aos-duration="1500" className="text-8xl font-extrabold mb-2">
            <CountUp target={48} duration={2} />
          </div>
          <p data-aos="fade-up" data-aos-delay="200" className="text-2xl font-medium">Años de Trayectoria</p>
          <p data-aos="fade-up" data-aos-delay="400" className="text-white/80 mt-2 max-w-xs leading-relaxed">
            Del esfuerzo comunitario de un barrio a una institución educativa distrital.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-12 gap-y-6 text-center border-t md:border-t-0 md:border-l border-white/20 pt-6 md:pt-0 md:pl-10 w-full md:w-auto">
          {stats.map((stat, i) => (
            <div key={i} data-aos="fade-left" data-aos-delay={(i + 1) * 100} className="hover:scale-110 transition-transform">
              <span className="text-4xl font-bold">
                <CountUp target={stat.target} prefix={stat.prefix} duration={1.8} />
              </span>
              <p className="text-xs text-white/80 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
