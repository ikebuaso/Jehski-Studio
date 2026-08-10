import React from 'react';
import { usePortfolio } from '../application/portfolioContext';

export const SurMesureSection: React.FC = () => {
  const { toggleSurMesure } = usePortfolio();

  return (
    <section
      id="sur-mesure-section"
      className="relative w-full bg-black py-28 md:py-36 px-6 border-t border-[#262626] flex flex-col items-center justify-center text-center overflow-hidden"
    >
      {/* Background dark subtle gradient texture */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-900/30 via-black to-black pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center opacity-10 grayscale pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        {/* Title */}
        <h2 className="font-display font-normal text-4xl md:text-6xl lg:text-7xl text-white tracking-display-xl uppercase">
          JESKI SUR MESURE
        </h2>

        {/* Subtitle Statement */}
        <p className="font-mono-bugatti text-xs md:text-sm text-neutral-300 tracking-[2.5px] uppercase max-w-2xl mx-auto leading-relaxed">
          THE PINNACLE OF CUSTOMIZATION. UNLIMITED CREATIVITY. INFINITE POSSIBILITIES.
        </p>

        {/* CTA Pill Button */}
        <div className="pt-4">
          <button
            id="sur-mesure-cta-button"
            onClick={() => toggleSurMesure(true)}
            className="h-[44px] px-8 rounded-full border border-white text-white font-mono-bugatti text-xs md:text-sm tracking-button uppercase bg-transparent hover:bg-white hover:text-black transition-all duration-300 cursor-pointer inline-flex items-center justify-center"
          >
            <span>DISCOVER JESKI SUR MESURE</span>
          </button>
        </div>
      </div>
    </section>
  );
};
