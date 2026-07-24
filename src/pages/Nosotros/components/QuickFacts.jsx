import React from 'react';
import CountUp from '../../../components/CountUp';

const facts = [
  { target: 1978, label: 'Año de Fundación' },
  { target: 1000, prefix: '+', label: 'Estudiantes Activos' },
  { target: 2, label: 'Jornadas' },
  { target: 3, label: 'Niveles Educativos' },
];

export default function QuickFacts() {
  return (
    <section className="bg-colegio-green py-10 px-4 md:px-10">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
        {facts.map((f, i) => (
          <div key={i} data-aos="fade-up" data-aos-delay={i * 100}>
            <span className="text-3xl md:text-4xl font-extrabold">
              <CountUp target={f.target} prefix={f.prefix} />
            </span>
            <p className="text-xs md:text-sm text-white/80 uppercase tracking-wider mt-1">{f.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
