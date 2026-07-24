import React from 'react';
import RotatingWord from '../../../components/RotatingWord';

const words = ['íntegros', 'capaces', 'innovadores', 'con valores'];

export default function MissionStatement() {
  return (
    <section className="py-16 px-4 md:px-10 bg-white text-center">
      <p className="text-2xl md:text-4xl font-bold text-gray-800 max-w-3xl mx-auto leading-snug">
        Formamos estudiantes{' '}
        <RotatingWord words={words} className="text-colegio-green" />
      </p>
    </section>
  );
}
