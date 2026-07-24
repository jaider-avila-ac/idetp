import React from 'react';
import { MapPin } from 'lucide-react';

export default function LocationCard() {
  return (
    <div data-aos="fade-up" className="bg-white p-8 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
        <MapPin className="text-colegio-yellow" size={22} />
        Ubicación
      </h2>
      <p className="text-gray-600">Carrera 13 No 84-44 La Esperanza</p>
      <div className="bg-gray-200 w-full h-64 mt-4 rounded flex items-center justify-center text-gray-500">
        Mapa de Google Maps aquí
      </div>
    </div>
  );
}
