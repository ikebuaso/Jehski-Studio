import React from 'react';
import { usePortfolio } from '../application/portfolioContext';

export const HeroSection: React.FC = () => {
  const { openProjectDetail } = usePortfolio();

  const handleDiscoverClick = () => {
    const el = document.getElementById('featured-grid');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero-section"
      className="relative w-full min-h-screen flex flex-col items-center justify-center pt-20 pb-16 px-6 overflow-hidden bg-black text-white"
    >
      {/* Background Video Layer */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1600"
        className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale filter brightness-75 scale-105 pointer-events-none transition-opacity duration-1000"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-black-car-parked-in-a-dark-room-41552-large.mp4"
          type="video/mp4"
        />
        <source
          src="https://cdn.coverr.co/videos/coverr-driving-a-luxurious-car-at-night-5464/1080p.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark Vignette & Atmospheric Radial Backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-black/20 via-black/70 to-black pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/30 to-black pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center space-y-8">
        {/* Large Signature Script "Jeski" */}
        <h1
          id="hero-brand-script"
          className="font-script text-white text-7xl md:text-9xl lg:text-[140px] leading-tight select-none drop-shadow-[0_10px_35px_rgba(255,255,255,0.08)]"
        >
          Jeski
        </h1>

        {/* Subtitle Statement */}
        <p
          id="hero-subtitle"
          className="font-mono-bugatti text-xs md:text-sm text-neutral-300 tracking-[3px] uppercase max-w-2xl leading-relaxed"
        >
          I AM JESSE IKEBUASO AND THIS IS MY PORTFOLIO.
        </p>

        {/* CTA Button: Primary Bugatti Transparent Pill */}
        <div className="pt-4">
          <button
            id="hero-cta-button"
            onClick={handleDiscoverClick}
            className="h-[44px] px-8 rounded-full border border-white text-white font-mono-bugatti text-xs md:text-sm tracking-button uppercase bg-transparent hover:bg-white hover:text-black transition-all duration-300 cursor-pointer flex items-center justify-center group"
          >
            <span>DISCOVER THE PORTFOLIO</span>
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
        <span className="font-mono-bugatti text-[10px] tracking-caption uppercase text-neutral-400">SCROLL</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-white to-transparent animate-pulse" />
      </div>
    </section>
  );
};
