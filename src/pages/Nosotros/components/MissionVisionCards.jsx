import React from 'react';
import { Target, Eye } from 'lucide-react';

const cards = [
  {
    icon: Target,
    title: 'Misión',
    text: 'Formar estudiantes íntegros, con valores éticos y académicos, preparados para enfrentar los retos del futuro.',
    borderClass: 'border-colegio-green',
    iconClass: 'text-colegio-green',
  },
  {
    icon: Eye,
    title: 'Visión',
    text: 'Ser una institución educativa líder y reconocida por la excelencia académica, la innovación pedagógica y la formación en valores.',
    borderClass: 'border-colegio-yellow',
    iconClass: 'text-colegio-yellow',
  },
];

export default function MissionVisionCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      {cards.map((card, i) => (
        <div
          key={i}
          data-aos="fade-up"
          data-aos-delay={i * 150}
          className={`bg-white p-8 rounded-xl shadow-lg border-t-4 ${card.borderClass}`}
        >
          <card.icon className={`${card.iconClass} mb-4`} size={32} />
          <h2 className="text-2xl font-bold mb-4 text-gray-800">{card.title}</h2>
          <p className="text-gray-600 leading-relaxed">{card.text}</p>
        </div>
      ))}
    </div>
  );
}
