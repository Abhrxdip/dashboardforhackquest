import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PlayerDashboard } from './components/PlayerDashboard';
import { LeaderboardSection } from './components/LeaderboardSection';
import { NFTGallery } from './components/NFTGallery';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div
      style={{
        background: '#050A05',
        minHeight: '100vh',
        color: '#E8F5E8',
        fontFamily: 'Outfit, sans-serif',
      }}
    >
      <Navbar />
      <main>
        <HeroSection />
        <PlayerDashboard />
        <LeaderboardSection />
        <NFTGallery />
      </main>
      <Footer />
    </div>
  );
}
