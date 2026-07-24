import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import AboutTabs from './components/AboutTabs';
import QuienesSomos from './components/QuienesSomos';
import QuickFacts from './components/QuickFacts';
import MisionVision from './components/MisionVision';
import Historia from './components/Historia';
import OfertaAcademica from './components/OfertaAcademica';
import Valores from './components/Valores';
import Filosofia from './components/Filosofia';
import PoliticaInstitucional from './components/PoliticaInstitucional';
import Simbolos from './components/Simbolos';

export default function Nosotros() {
 return (
 <div className="bg-white min-h-screen">
 <Navbar />
 <AboutTabs />
 <QuienesSomos />
 <QuickFacts />
 <MisionVision />
 <Historia />
 <OfertaAcademica />
 <Valores />
 <Filosofia />
 <PoliticaInstitucional />
 <Simbolos />
 <Footer />
 </div>
 );
}
