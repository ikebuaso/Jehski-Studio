import React from 'react';
import { usePortfolio } from '../application/portfolioContext';

export const LifestyleSection: React.FC = () => {
  const { openProjectDetail } = usePortfolio();

  return (
    <section id="lifestyle-section" className="w-full bg-black py-24 px-6 md:px-12 border-t border-[#262626]">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Heading */}
        <div className="text-left">
          <h2 className="font-display font-normal text-3xl md:text-5xl text-white tracking-display-lg uppercase">
            EMBRACE THE JESKI LIFESTYLE
          </h2>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Item 1: MenoSpot */}
          <div
            id="lifestyle-item-menospot"
            onClick={() => openProjectDetail('menospot')}
            className="group cursor-pointer space-y-4"
          >
            {/* Image Frame */}
            <div className="relative aspect-[16/10] bg-[#141414] border border-[#262626] overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center grayscale group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-90"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=1200')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>

            {/* Content Details */}
            <div className="space-y-1">
              <h3 className="font-display text-xl md:text-2xl text-white tracking-display-sm uppercase">
                MENOSPOT × SAFETY
              </h3>
              <p className="font-mono-bugatti text-[11px] text-neutral-400 tracking-caption uppercase">
                WOMEN-ONLY SAFETY MAPPING
              </p>
              <div className="pt-2">
                <span className="font-mono-bugatti text-xs text-white tracking-button uppercase underline underline-offset-4 group-hover:text-neutral-300 transition-colors">
                  LEARN MORE
                </span>
              </div>
            </div>
          </div>

          {/* Item 2: Vita */}
          <div
            id="lifestyle-item-vita"
            onClick={() => openProjectDetail('vita')}
            className="group cursor-pointer space-y-4"
          >
            {/* Image Frame */}
            <div className="relative aspect-[16/10] bg-[#141414] border border-[#262626] overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center grayscale group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-90"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1200')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>

            {/* Content Details */}
            <div className="space-y-1">
              <h3 className="font-display text-xl md:text-2xl text-white tracking-display-sm uppercase">
                VITA × BLOCKCHAIN
              </h3>
              <p className="font-mono-bugatti text-[11px] text-neutral-400 tracking-caption uppercase">
                CRYPTOGRAPHIC ACADEMIC VERIFICATION
              </p>
              <div className="pt-2">
                <span className="font-mono-bugatti text-xs text-white tracking-button uppercase underline underline-offset-4 group-hover:text-neutral-300 transition-colors">
                  LEARN MORE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
