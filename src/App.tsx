import React from 'react';
import { PortfolioProvider } from './application/portfolioContext';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { FeaturedGrid } from './components/FeaturedGrid';
import { LifestyleSection } from './components/LifestyleSection';
import { SurMesureSection } from './components/SurMesureSection';
import { MaisonSection } from './components/MaisonSection';
import { SignatureQuote } from './components/SignatureQuote';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { SurMesureWizardModal } from './components/SurMesureWizardModal';
import { NavigationDrawer } from './components/NavigationDrawer';
import { SearchModal } from './components/SearchModal';

export default function App() {
  return (
    <PortfolioProvider>
      <div className="min-h-screen bg-black text-white font-serif-body selection:bg-neutral-800 selection:text-white antialiased">
        {/* Navigation Bar */}
        <TopNav />

        {/* Main Content Sections */}
        <main>
          <HeroSection />
          <FeaturedGrid />
          <LifestyleSection />
          <SurMesureSection />
          <MaisonSection />
          <SignatureQuote />
        </main>

        {/* Footer */}
        <Footer />

        {/* Modals & Overlays */}
        <ProjectDetailModal />
        <SurMesureWizardModal />
        <NavigationDrawer />
        <SearchModal />
      </div>
    </PortfolioProvider>
  );
}
