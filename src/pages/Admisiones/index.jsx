import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import AdmisionesHero from './components/AdmisionesHero';
import AspiranteTypes from './components/AspiranteTypes';
import RequiredDocuments from './components/RequiredDocuments';
import AdmisionesCTA from './components/AdmisionesCTA';

export default function Admisiones() {
 return (
 <div className="bg-white min-h-screen">
 <Navbar />
 <AdmisionesHero />
 <AspiranteTypes />
 <RequiredDocuments />
 <AdmisionesCTA />
 <Footer />
 </div>
 );
}
