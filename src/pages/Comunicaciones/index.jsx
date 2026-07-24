import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import LiveStreamPlayer from './components/LiveStreamPlayer';
import SocialGrid from './components/SocialGrid';

export default function Comunicaciones() {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <LiveStreamPlayer />
      <SocialGrid />
      <Footer />
    </div>
  );
}
