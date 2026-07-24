import React from 'react';

const hitos = [
 {
 year: '1978',
 text: 'Con gestión comunitaria, rifas y bazares, los vecinos de La Esmeralda construyen la primera sede y abre la escuela comunitaria con los grados 1° a 5°, impulsada por el líder del barrio, Evardo Turizo Palencia.',
 },
 {
 year: '1981',
 text: 'La escuela obtiene reconocimiento oficial mediante resolución departamental como"Escuela Mixta N.º 48".',
 },
 {
 year: '1992 - 1993',
 text: 'Se construye una moderna sede de dos plantas y se abre el programa de secundaria, con docentes profesionales vinculados a la institución.',
 },
 {
 year: '2003',
 text: 'Mediante acuerdo distrital nace el Instituto Distrital Evardo Turizo Palencia, hoy con más de 1.000 estudiantes entre Preescolar y Secundaria, en dos jornadas.',
 },
];

export default function Historia() {
 return (
 <section id="historia" className="scroll-mt-36 py-16 bg-white px-4 md:px-10">
 <div className="max-w-4xl mx-auto">
 <h2 className="text-3xl font-bold text-gray-800 mb-2">Nuestra Historia</h2>
 <p className="text-gray-500 mb-10">Del esfuerzo comunitario de un barrio a una institución distrital.</p>

 <div className="relative border-l-2 border-gray-300 pl-8 space-y-10">
 {hitos.map((h, i) => (
 <div key={i} data-aos="fade-up" data-aos-delay={i * 100} className="relative">
 <span className="absolute -left-[2.55rem] top-0 w-5 h-5 bg-colegio-green border-4 border-white"></span>
 <span className="text-colegio-yellow font-bold text-sm uppercase tracking-wider">{h.year}</span>
 <p className="text-gray-600 leading-relaxed mt-1">{h.text}</p>
 </div>
 ))}
 </div>
 </div>
 </section>
 );
}
