import React from 'react';
import { usePortfolio } from '../application/portfolioContext';
import { X, Search, Sparkles, ArrowRight } from 'lucide-react';
import { ProjectCategory } from '../domain/entities';

export const NavigationDrawer: React.FC = () => {
  const {
    isNavOpen,
    toggleNav,
    toggleSearch,
    toggleSurMesure,
    openProjectDetail,
    activeCategory,
    setActiveCategory
  } = usePortfolio();

  if (!isNavOpen) return null;

  const handleCategorySelect = (cat: ProjectCategory | 'ALL') => {
    setActiveCategory(cat);
    toggleNav(false);
    const grid = document.getElementById('featured-grid');
    if (grid) grid.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      id="navigation-drawer-overlay"
      className="fixed inset-0 z-50 bg-black/98 text-white flex flex-col justify-between p-6 md:p-12 overflow-y-auto animate-in fade-in duration-300"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-[#262626] pb-6">
        <span className="font-display text-lg tracking-wordmark uppercase text-white">
          JESKI — NAVIGATION
        </span>

        <button
          onClick={() => toggleNav(false)}
          className="w-10 h-10 rounded-full border border-white/20 hover:border-white flex items-center justify-center text-white transition-all cursor-pointer"
          aria-label="Close navigation"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Drawer Links Grid */}
      <div className="my-auto py-8 grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto w-full">
        {/* Col 1: Primary Categories */}
        <div className="space-y-6">
          <h3 className="font-mono-bugatti text-[11px] text-neutral-400 tracking-caption uppercase">
            PORTFOLIO CATEGORIES
          </h3>
          <ul className="space-y-4">
            {(['ALL', 'PROJECTS', 'ENGINEERING', 'AGENCY'] as const).map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => handleCategorySelect(cat)}
                  className={`font-display text-3xl md:text-4xl uppercase tracking-display-sm transition-all text-left block cursor-pointer ${
                    activeCategory === cat ? 'text-white underline underline-offset-8' : 'text-neutral-500 hover:text-white'
                  }`}
                >
                  {cat === 'ALL' ? 'ALL WORKS' : cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 2: Highlighted Works */}
        <div className="space-y-6">
          <h3 className="font-mono-bugatti text-[11px] text-neutral-400 tracking-caption uppercase">
            HIGHLIGHTED SHOWCASES
          </h3>
          <ul className="space-y-3 font-serif-body text-lg text-neutral-300">
            <li>
              <button
                onClick={() => {
                  toggleNav(false);
                  openProjectDetail('pentraq');
                }}
                className="hover:text-white flex items-center gap-2 group cursor-pointer"
              >
                <span>Pentraq (Penetration SaaS)</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  toggleNav(false);
                  openProjectDetail('aura');
                }}
                className="hover:text-white flex items-center gap-2 group cursor-pointer"
              >
                <span>Aura (Fintech & Wealth)</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  toggleNav(false);
                  openProjectDetail('menospot');
                }}
                className="hover:text-white flex items-center gap-2 group cursor-pointer"
              >
                <span>MenoSpot (Safety Network)</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  toggleNav(false);
                  openProjectDetail('vita');
                }}
                className="hover:text-white flex items-center gap-2 group cursor-pointer"
              >
                <span>Vita (Academic Blockchain)</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Bespoke & Actions */}
        <div className="space-y-6">
          <h3 className="font-mono-bugatti text-[11px] text-neutral-400 tracking-caption uppercase">
            BESPOKE & UTILITIES
          </h3>
          <div className="space-y-4">
            <button
              onClick={() => {
                toggleNav(false);
                toggleSurMesure(true);
              }}
              className="w-full p-4 bg-[#0d0d0d] border border-[#262626] hover:border-white text-left font-mono-bugatti text-xs tracking-caption uppercase flex items-center justify-between group transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-white" />
                <span>JESKI SUR MESURE</span>
              </div>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => {
                toggleNav(false);
                toggleSearch(true);
              }}
              className="w-full p-4 bg-[#0d0d0d] border border-[#262626] hover:border-white text-left font-mono-bugatti text-xs tracking-caption uppercase flex items-center justify-between group transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-white" />
                <span>SEARCH PORTFOLIO</span>
              </div>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="pt-6 border-t border-[#262626] flex flex-col md:flex-row items-center justify-between text-neutral-500 font-mono-bugatti text-[10px] tracking-widest gap-2">
        <span>© 2024 JESKI STUDIOS — ALL RIGHTS RESERVED</span>
        <span>JESSE IKEBUASO PORTFOLIO</span>
      </div>
    </div>
  );
};
