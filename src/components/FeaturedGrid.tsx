import React from 'react';
import { usePortfolio } from '../application/portfolioContext';

export const FeaturedGrid: React.FC = () => {
  const { openProjectDetail } = usePortfolio();

  return (
    <section id="featured-grid" className="w-full bg-black py-20 px-6 md:px-12 border-t border-[#262626]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* Card 1: Pentraq */}
        <div
          id="featured-card-pentraq"
          onClick={() => openProjectDetail('pentraq')}
          className="group relative h-[480px] md:h-[580px] bg-[#141414] border border-[#262626] p-8 md:p-12 flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-500 hover:border-white/40"
        >
          {/* Background image overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-45 transition-opacity duration-700 grayscale group-hover:scale-105 transition-transform"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90" />

          {/* Card Top Label */}
          <div className="relative z-10 text-center">
            <span className="font-mono-bugatti text-[11px] text-neutral-300 tracking-caption uppercase block">
              PENETRATION TESTING SAAS
            </span>
          </div>

          {/* Cursive Title in Center */}
          <div className="relative z-10 text-center my-auto">
            <h2 className="font-script text-white text-6xl md:text-8xl drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-500">
              Pentraq
            </h2>
          </div>

          {/* Card Bottom CTA */}
          <div className="relative z-10 text-center">
            <button
              className="inline-block font-mono-bugatti text-xs text-white tracking-button uppercase underline underline-offset-8 group-hover:text-neutral-200 transition-colors"
            >
              LEARN MORE
            </button>
          </div>
        </div>

        {/* Card 2: Aura */}
        <div
          id="featured-card-aura"
          onClick={() => openProjectDetail('aura')}
          className="group relative h-[480px] md:h-[580px] bg-[#141414] border border-[#262626] p-8 md:p-12 flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-500 hover:border-white/40"
        >
          {/* Background image overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-45 transition-opacity duration-700 grayscale group-hover:scale-105 transition-transform"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90" />

          {/* Card Top Label */}
          <div className="relative z-10 text-center">
            <span className="font-mono-bugatti text-[11px] text-neutral-300 tracking-caption uppercase block">
              FINTECH & LIFESTYLE
            </span>
          </div>

          {/* Cursive Title in Center */}
          <div className="relative z-10 text-center my-auto">
            <h2 className="font-script text-white text-6xl md:text-8xl drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-500">
              Aura
            </h2>
          </div>

          {/* Card Bottom CTA */}
          <div className="relative z-10 text-center">
            <button
              className="inline-block font-mono-bugatti text-xs text-white tracking-button uppercase underline underline-offset-8 group-hover:text-neutral-200 transition-colors"
            >
              LEARN MORE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
