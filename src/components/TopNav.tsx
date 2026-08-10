import React from 'react';
import { usePortfolio } from '../application/portfolioContext';
import { Menu, Sparkles } from 'lucide-react';

export const TopNav: React.FC = () => {
  const { toggleNav, toggleSurMesure } = usePortfolio();

  return (
    <header id="top-nav" className="fixed top-0 left-0 right-0 z-40 h-[56px] px-6 md:px-12 flex items-center justify-between bg-black/80 backdrop-blur-md border-b border-[#262626]">
      {/* Left: WORDMARK DISPLAY */}
      <a
        id="wordmark-link"
        href="#"
        className="font-display font-normal text-[14px] md:text-[16px] text-white tracking-wordmark uppercase hover:opacity-90 transition-opacity"
      >
        JESKI
      </a>

      {/* Right: Actions (Sur Mesure, Menu) */}
      <div id="nav-actions" className="flex items-center gap-4 md:gap-6">
        <button
          id="sur-mesure-nav-button"
          onClick={() => toggleSurMesure(true)}
          className="hidden sm:flex items-center gap-1.5 text-white font-mono-bugatti text-[11px] tracking-[2px] uppercase border border-[#262626] rounded-full px-3 py-1 hover:border-white transition-all cursor-pointer"
        >
          <Sparkles className="w-3 h-3 text-neutral-300" />
          <span>SUR MESURE</span>
        </button>

        <button
          id="nav-menu-button"
          onClick={() => toggleNav(true)}
          className="flex items-center gap-2 text-white font-mono-bugatti text-[12px] tracking-[2px] uppercase hover:text-neutral-300 transition-colors cursor-pointer group py-2"
          aria-label="Open Navigation Menu"
        >
          <Menu className="w-4 h-4 transition-transform group-hover:scale-110" />
          <span>MENU</span>
        </button>
      </div>
    </header>
  );
};
