import React, { useRef, useEffect } from 'react';
import { usePortfolio } from '../application/portfolioContext';
import { X, Search as SearchIcon, ArrowRight } from 'lucide-react';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, toggleSearch, searchQuery, setSearchQuery, filteredProjects, openProjectDetail } = usePortfolio();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  return (
    <div
      id="search-modal-overlay"
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-start p-6 md:p-12 text-white animate-in fade-in duration-200"
    >
      <div className="w-full max-w-4xl mx-auto space-y-8">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-[#262626] pb-4">
          <span className="font-mono-bugatti text-[11px] text-neutral-400 tracking-caption uppercase">
            JESKI STUDIOS — PORTFOLIO SEARCH
          </span>

          <button
            onClick={() => toggleSearch(false)}
            className="w-10 h-10 rounded-full border border-white/20 hover:border-white flex items-center justify-center text-white transition-all cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Bar */}
        <div className="relative">
          <SearchIcon className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-6 text-neutral-400" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Pentraq, Aura, Rust, Security, Blockchain, Architecture..."
            className="w-full pl-10 pr-4 py-4 bg-transparent border-b border-[#3a3a3a] focus:border-white text-white font-serif-body text-xl md:text-2xl placeholder:text-neutral-600 focus:outline-none transition-colors"
          />
        </div>

        {/* Search Results List */}
        <div className="max-h-[60vh] overflow-y-auto space-y-4 pr-2">
          {filteredProjects.length === 0 ? (
            <div className="py-12 text-center text-neutral-500 font-serif-body text-lg">
              No architectural projects found matching "{searchQuery}". Try searching for 'SaaS', 'Security', 'Fintech', or 'Rust'.
            </div>
          ) : (
            filteredProjects.map((p) => (
              <div
                key={p.id}
                onClick={() => {
                  toggleSearch(false);
                  openProjectDetail(p.id);
                }}
                className="p-6 bg-[#0d0d0d] border border-[#262626] hover:border-white/50 cursor-pointer transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <div className="font-mono-bugatti text-[10px] text-neutral-400 tracking-caption uppercase">
                    {p.categoryLabel} — {p.year}
                  </div>
                  <div className="font-display text-2xl text-white tracking-display-sm uppercase group-hover:text-neutral-200">
                    {p.title}
                  </div>
                  <p className="font-serif-body text-sm text-neutral-400 line-clamp-1">
                    {p.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-white font-mono-bugatti text-xs tracking-button uppercase opacity-80 group-hover:opacity-100">
                  <span>EXPLORE</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
