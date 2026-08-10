import React from 'react';
import { usePortfolio } from '../application/portfolioContext';

export const MaisonSection: React.FC = () => {
  const { openProjectDetail } = usePortfolio();

  return (
    <section id="maison-section" className="w-full bg-black py-24 px-6 md:px-12 border-t border-[#262626]">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Heading */}
        <div className="text-left">
          <h2 className="font-display font-normal text-3xl md:text-5xl text-white tracking-display-lg uppercase">
            ENGINEERING & SYSTEMS ARCHITECTURE
          </h2>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Item 1: GARBAGE Controller */}
          <div
            id="maison-item-garbage-controller"
            onClick={() => openProjectDetail('garbage-controller')}
            className="group cursor-pointer space-y-4"
          >
            <div className="relative aspect-[16/10] bg-[#141414] border border-[#262626] overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center grayscale group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-90"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-lg md:text-xl text-white tracking-display-sm uppercase">
                GARBAGE CONTROLLER
              </h3>
              <p className="font-mono-bugatti text-[11px] text-neutral-400 tracking-caption uppercase">
                IOT & URBAN TELEMETRY
              </p>
              <div>
                <span className="font-mono-bugatti text-[11px] text-white tracking-button uppercase underline underline-offset-4 group-hover:text-neutral-300 transition-colors">
                  LEARN MORE
                </span>
              </div>
            </div>
          </div>

          {/* Item 2: Telecom VTU */}
          <div
            id="maison-item-telecom-vtu"
            onClick={() => openProjectDetail('telecom-vtu')}
            className="group cursor-pointer space-y-4"
          >
            <div className="relative aspect-[16/10] bg-[#141414] border border-[#262626] overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center grayscale group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-90"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-lg md:text-xl text-white tracking-display-sm uppercase">
                TELECOM VTU SWITCH
              </h3>
              <p className="font-mono-bugatti text-[11px] text-neutral-400 tracking-caption uppercase">
                FINANCIAL TRANSACTION SWITCH
              </p>
              <div>
                <span className="font-mono-bugatti text-[11px] text-white tracking-button uppercase underline underline-offset-4 group-hover:text-neutral-300 transition-colors">
                  LEARN MORE
                </span>
              </div>
            </div>
          </div>

          {/* Item 3: MediTrack */}
          <div
            id="maison-item-meditrack"
            onClick={() => openProjectDetail('meditrack')}
            className="group cursor-pointer space-y-4"
          >
            <div className="relative aspect-[16/10] bg-[#141414] border border-[#262626] overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center grayscale group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-90"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-lg md:text-xl text-white tracking-display-sm uppercase">
                MEDITRACK PROTOCOL
              </h3>
              <p className="font-mono-bugatti text-[11px] text-neutral-400 tracking-caption uppercase">
                CLINICAL LOGISTICS TELEMETRY
              </p>
              <div>
                <span className="font-mono-bugatti text-[11px] text-white tracking-button uppercase underline underline-offset-4 group-hover:text-neutral-300 transition-colors">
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
