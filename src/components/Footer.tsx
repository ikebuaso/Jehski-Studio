import React from 'react';
import { usePortfolio } from '../application/portfolioContext';

export const Footer: React.FC = () => {
  const { openProjectDetail, toggleSurMesure, toggleContact } = usePortfolio();

  return (
    <footer id="footer-section" className="w-full bg-black text-[#999999] py-16 md:py-24 px-6 md:px-12 border-t border-[#262626]">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* 4-Column Grid */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-[10px] font-mono-bugatti"
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px' }}
        >
          {/* Column 1: PROJECTS */}
          <div className="space-y-4">
            <h4 className="font-mono-bugatti text-[11px] text-white tracking-caption uppercase">
              PROJECTS
            </h4>
            <ul className="space-y-2.5 text-neutral-400">
              <li>
                <button
                  onClick={() => openProjectDetail('pentraq')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Pentraq
                </button>
              </li>
              <li>
                <button
                  onClick={() => openProjectDetail('aura')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  AURA
                </button>
              </li>
              <li>
                <button
                  onClick={() => openProjectDetail('menospot')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  MenoSpot
                </button>
              </li>
              <li>
                <button
                  onClick={() => openProjectDetail('vita')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  VITA
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: ENGINEERING */}
          <div className="space-y-4">
            <h4 className="font-mono-bugatti text-[11px] text-white tracking-caption uppercase">
              ENGINEERING
            </h4>
            <ul className="space-y-2.5 text-neutral-400">
              <li>
                <button
                  onClick={() => openProjectDetail('garbage-controller')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  GARBAGE Controller
                </button>
              </li>
              <li>
                <button
                  onClick={() => openProjectDetail('telecom-vtu')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Telecom VTU
                </button>
              </li>
              <li>
                <button
                  onClick={() => openProjectDetail('meditrack')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  MediTrack
                </button>
              </li>
              <li>
                <button
                  onClick={() => openProjectDetail('fieldops')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  FieldOps
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: AGENCY */}
          <div className="space-y-4">
            <h4 className="font-mono-bugatti text-[11px] text-white tracking-caption uppercase">
              AGENCY
            </h4>
            <ul className="space-y-2.5 text-neutral-400">
              <li>
                <button
                  onClick={() => openProjectDetail('lagos-heritage')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Lagos Heritage College
                </button>
              </li>
              <li>
                <button
                  onClick={() => openProjectDetail('duplex-16-enugu')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Duplex 16 Enugu
                </button>
              </li>
              <li>
                <button
                  onClick={() => openProjectDetail('novoview-properties')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Novoview Properties
                </button>
              </li>
              <li>
                <button
                  onClick={() => openProjectDetail('content-pipelines')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Content Pipelines
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: CONTACT & LEGAL */}
          <div className="space-y-4">
            <h4 className="font-mono-bugatti text-[11px] text-white tracking-caption uppercase">
              CONTACT
            </h4>
            <ul className="space-y-2.5 text-neutral-400">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/ikebuasojesse"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li className="pt-2 text-neutral-500 font-mono-bugatti text-[10px] tracking-widest">
                © 2024 JESKI
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Wordmark Section */}
        {/* Mobile View: Clean Centered Visible Wordmark */}
        <div className="md:hidden pt-8 border-t border-[#1a1a1a] flex justify-center items-center">
          <span className="font-display text-sm text-white tracking-wordmark uppercase">
            JESKI
          </span>
        </div>

        {/* Desktop View: Giant Bugatti-Style Watermark faded to the right */}
        <div className="hidden md:block pt-12 border-t border-[#1a1a1a] relative overflow-hidden select-none group cursor-pointer">
          <div className="w-full overflow-hidden leading-none">
            <h2 className="font-display text-[17vw] leading-none uppercase font-bold tracking-tight whitespace-nowrap bg-gradient-to-r from-neutral-200/25 via-neutral-400/15 to-transparent group-hover:from-neutral-100/40 group-hover:via-neutral-300/25 bg-clip-text text-transparent opacity-75 group-hover:opacity-100 group-hover:scale-[1.01] origin-left transition-all duration-1000 ease-out [mask-image:linear-gradient(to_right,rgba(0,0,0,1)_35%,rgba(0,0,0,0)_85%)]">
              JESKI
            </h2>
          </div>
        </div>
      </div>
    </footer>
  );
};
