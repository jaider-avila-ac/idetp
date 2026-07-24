import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Nosotros from './pages/Nosotros';
import Admisiones from './pages/Admisiones';
import Documentos from './pages/Documentos';
import RecursosDigitales from './pages/RecursosDigitales';
import Noticias from './pages/Noticias';
import CasosExito from './pages/CasosExito';
import Comunicaciones from './pages/Comunicaciones';
import Contacto from './pages/Contacto';
import CustomCursor from './components/CustomCursor';

function App() {
  return (
    <BrowserRouter>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/admisiones" element={<Admisiones />} />
        <Route path="/documentos" element={<Documentos />} />
        <Route path="/recursos-digitales" element={<RecursosDigitales />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/casos-exito" element={<CasosExito />} />
        <Route path="/comunicaciones" element={<Comunicaciones />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
