import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import HeroBanner from './components/HeroBanner';
import QuickLinks from './components/QuickLinks';
import StatsBanner from './components/StatsBanner';
import NewsSection from './components/NewsSection';
import SuccessCases from './components/SuccessCases';
import UpcomingEvents from './components/UpcomingEvents';
import LearningScenarios from './components/LearningScenarios';
import Recognitions from './components/Recognitions';

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen overflow-x-hidden selection:bg-colegio-yellow selection:text-white">
      <Navbar />
      <HeroBanner />
      <QuickLinks />
      <StatsBanner />
      <NewsSection />
      <SuccessCases />
      <UpcomingEvents />
      <LearningScenarios />
      <Recognitions />
      <Footer />
    </div>
  );
}
