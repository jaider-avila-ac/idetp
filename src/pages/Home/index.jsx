import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import PromoPopup from '../../components/PromoPopup';
import HeroBanner from './components/HeroBanner';
import QuickLinks from './components/QuickLinks';
import StatsBanner from './components/StatsBanner';
import MissionStatement from './components/MissionStatement';
import NewsSection from './components/NewsSection';
import SuccessCases from './components/SuccessCases';
import UpcomingEvents from './components/UpcomingEvents';
import LearningScenarios from './components/LearningScenarios';
import Recognitions from './components/Recognitions';
import popImage from '../../assets/pop.jpg';

export default function Home() {
  return (
    <div className="bg-white min-h-screen overflow-x-hidden selection:bg-colegio-yellow selection:text-white">
      <PromoPopup id="promo-home" image={popImage} alt="Promoción vigente" href="/admisiones" />
      <Navbar />
      <HeroBanner />
      <QuickLinks />
      <StatsBanner />
      <MissionStatement />
      <NewsSection />
      <SuccessCases />
      <UpcomingEvents />
      <LearningScenarios />
      <Recognitions />
      <Footer />
    </div>
  );
}
