import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import AmbientOrbs from '../../../components/AmbientOrbs';

const info = [
  { accent: 'green', icon: MapPin, label: 'Ubicación', value: 'Carrera 13 No 84-14, La Esmeralda, Barranquilla' },
  { accent: 'yellow', icon: Phone, label: 'Teléfono', value: '605-3569707 - 3163861684' },
  { accent: 'green', icon: Mail, label: 'Correo', value: 'evardoturizo@hotmail.com' },
];

const accentClasses = {
  green: 'bg-colegio-green',
  yellow: 'bg-colegio-yellow',
};

export default function LocationCard() {
  return (
    <div className="relative">
      <AmbientOrbs primary="green" secondary="yellow" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10 relative">
        {info.map((item, i) => (
          <div key={i} data-aos="fade-up" data-aos-delay={i * 100} className="flex flex-col bg-white border-2 border-gray-200">
            <div className={`${accentClasses[item.accent]} h-14 flex items-center justify-center`}>
              <item.icon className="text-white" size={22} />
            </div>
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-400">{item.label}</p>
              <p className="text-gray-700 text-sm mt-1 leading-relaxed">{item.value}</p>
            </div>
          </div>
        ))}
      </div>
      <div data-aos="fade-up" className="border-2 border-gray-200 relative">
        <iframe
          title="Ubicación IDETP"
          className="w-full h-80 border-0 block"
          loading="lazy"
          src="https://www.google.com/maps?q=Carrera+13+%2384-14,+La+Esmeralda,+Barranquilla&output=embed"
        ></iframe>
      </div>
    </div>
  );
}
