import React from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles, FlaskConical, Trees, Lightbulb, GraduationCap } from 'lucide-react';

const scenarios = [
  { icon: Sparkles, title: 'Aulas Inteligentes', text: 'Espacios equipados con tecnología para clases dinámicas.' },
  { icon: FlaskConical, title: 'Laboratorios', text: 'Práctica directa en ciencias y proyectos de aula.' },
  { icon: Trees, title: 'Zonas Verdes', text: 'Áreas al aire libre para el descanso y la recreación.' },
  { icon: Lightbulb, title: 'Salas de Innovación', text: 'Ambientes para proyectos, robótica y tecnología.' },
];

export default function LearningScenarios() {
  return (
    <section className="bg-white py-20 px-4 md:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">

        {/* Columna izquierda: collage de escenarios */}
        <div data-aos="fade-right" className="lg:col-span-2 relative h-[420px] mx-6 sm:mx-10 lg:mx-0">
          <a href="/comunicaciones" className="absolute inset-0 overflow-hidden group cursor-pointer">
            <img
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=900&auto=format&fit=crop"
              alt="Escenario principal del IDETP"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/15 transition-colors duration-300 flex items-center justify-center">
              <div className="bg-colegio-yellow w-16 h-16 flex items-center justify-center">
                <Play size={26} className="fill-white text-white ml-1" />
              </div>
            </div>
          </a>

          <motion.div
            className="absolute -top-5 -right-5 w-28 h-28 border-4 border-white overflow-hidden"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=400&auto=format&fit=crop"
              alt="Estudiantes en clase"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            className="absolute -bottom-5 -left-5 w-32 h-24 border-4 border-white overflow-hidden"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <img
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=400&auto=format&fit=crop"
              alt="Estudiantes participando en clase"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            className="absolute bottom-6 right-0 translate-x-3 bg-colegio-green text-white flex items-center gap-3 px-4 py-3"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
          >
            <GraduationCap size={22} />
            <div>
              <p className="font-bold text-sm leading-none">+1000</p>
              <p className="text-[11px] text-white/80 mt-1 whitespace-nowrap">Estudiantes activos</p>
            </div>
          </motion.div>
        </div>

        {/* Columna derecha: contenido */}
        <div data-aos="fade-left" className="lg:col-span-3">
          <span className="inline-block bg-colegio-yellow text-white text-xs font-bold uppercase tracking-wider px-4 py-1.5 mb-4">
            Nuestros Escenarios
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight mb-5">
            Un entorno pensado<br className="hidden md:block" /> para aprender y crecer
          </h2>
          <p className="text-gray-500 leading-relaxed mb-8 max-w-xl">
            Diseñamos cada espacio del instituto para potenciar el aprendizaje, la creatividad y el
            bienestar de nuestros estudiantes, dentro y fuera del aula.
          </p>

          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6 mb-9">
            {scenarios.map((s, i) => (
              <div key={i} data-aos="fade-up" data-aos-delay={i * 100} className="flex gap-3">
                <div className={`${i % 2 === 0 ? 'bg-colegio-green' : 'bg-colegio-yellow'} w-10 h-10 flex items-center justify-center text-white shrink-0`}>
                  <s.icon size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-sm">{s.title}</h3>
                  <p className="text-gray-500 text-xs mt-1 leading-relaxed">{s.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-gray-200">
            <a
              href="/nosotros"
              className="bg-colegio-green hover:bg-colegio-green-dark text-white font-semibold px-7 py-3 transition-colors duration-300"
            >
              Conoce el instituto
            </a>
            <a href="/comunicaciones" className="group flex items-center gap-3 text-gray-500 text-sm hover:text-colegio-green transition-colors">
              <div className="bg-colegio-red w-8 h-8 flex items-center justify-center text-white shrink-0">
                <Play size={13} className="fill-white ml-0.5" />
              </div>
              Video institucional
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
