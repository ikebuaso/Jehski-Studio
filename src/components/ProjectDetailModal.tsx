import React from 'react';
import { usePortfolio } from '../application/portfolioContext';
import { X, ExternalLink, ShieldCheck, Cpu, ArrowUpRight } from 'lucide-react';

export const ProjectDetailModal: React.FC = () => {
  const { selectedProject, closeProjectDetail, toggleSurMesure } = usePortfolio();

  if (!selectedProject) return null;

  return (
    <div
      id="project-detail-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/95 backdrop-blur-xl flex flex-col items-center justify-start text-white animate-in fade-in duration-300"
    >
      {/* Fixed Sticky Close Header */}
      <div className="sticky top-0 z-50 w-full bg-black/90 border-b border-[#262626] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-mono-bugatti text-[10px] text-neutral-400 tracking-caption uppercase">
            {selectedProject.categoryLabel}
          </span>
          <span className="text-neutral-600">•</span>
          <span className="font-display text-base text-white tracking-display-sm uppercase">
            {selectedProject.title}
          </span>
        </div>

        <button
          id="close-modal-button"
          onClick={closeProjectDetail}
          className="w-10 h-10 rounded-full border border-white/20 hover:border-white flex items-center justify-center text-white transition-all cursor-pointer hover:rotate-90"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Content Area */}
      <div className="w-full max-w-5xl mx-auto px-6 py-12 space-y-16">
        {/* Hero Cover Banner */}
        <div className="relative w-full aspect-[21/9] bg-[#141414] border border-[#262626] overflow-hidden">
          <img
            src={selectedProject.heroImage}
            alt={selectedProject.title}
            className="w-full h-full object-cover grayscale brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono-bugatti text-xs text-neutral-400 tracking-caption uppercase block mb-1">
                {selectedProject.year} — {selectedProject.client}
              </span>
              <h1 className="font-script text-6xl md:text-8xl text-white drop-shadow-md">
                {selectedProject.title}
              </h1>
            </div>

            {selectedProject.liveUrl && (
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-6 rounded-full border border-white text-white font-mono-bugatti text-xs tracking-button uppercase inline-flex items-center gap-2 hover:bg-white hover:text-black transition-all cursor-pointer"
              >
                <span>EXPLORE DEMO</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Tagline & Role */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-6 border-y border-[#262626]">
          <div>
            <span className="font-mono-bugatti text-[10px] text-neutral-400 tracking-caption uppercase block mb-1">ROLE</span>
            <span className="font-display text-lg text-white tracking-display-sm uppercase">UI UX DESIGNER</span>
          </div>
          <div>
            <span className="font-mono-bugatti text-[10px] text-neutral-400 tracking-caption uppercase block mb-1">CLIENT</span>
            <span className="font-display text-lg text-white tracking-display-sm uppercase">{selectedProject.client}</span>
          </div>
          <div>
            <span className="font-mono-bugatti text-[10px] text-neutral-400 tracking-caption uppercase block mb-1">YEAR</span>
            <span className="font-display text-lg text-white tracking-display-sm uppercase">{selectedProject.year}</span>
          </div>
        </div>

        {/* Case Study Section (Bugatti Text Regular Serif) */}
        <div className="space-y-6">
          <h2 className="font-display text-2xl text-white tracking-display-md uppercase border-b border-[#262626] pb-2">
            ARCHITECTURAL OVERVIEW
          </h2>
          <p className="font-serif-body text-lg md:text-xl text-neutral-300 leading-relaxed">
            {selectedProject.fullCaseStudy}
          </p>
        </div>

        {/* Specifications Table (spec-cell layout) */}
        {selectedProject.specifications && selectedProject.specifications.length > 0 && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl text-white tracking-display-md uppercase border-b border-[#262626] pb-2">
              TECHNICAL SPECIFICATIONS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {selectedProject.specifications.map((spec, idx) => (
                <div key={idx} className="p-6 bg-[#0d0d0d] border border-[#262626] space-y-1">
                  <div className="font-display text-2xl text-white tracking-display-sm uppercase">
                    {spec.value}
                  </div>
                  <div className="font-mono-bugatti text-[10px] text-neutral-400 tracking-caption uppercase">
                    {spec.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="space-y-4">
          <h2 className="font-display text-2xl text-white tracking-display-md uppercase border-b border-[#262626] pb-2">
            UI/UX & UI DEVELOPMENT STACK
          </h2>
          <div className="flex flex-wrap gap-2">
            {selectedProject.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="font-mono-bugatti text-xs text-neutral-300 bg-[#141414] border border-[#262626] px-4 py-2 rounded-none tracking-caption uppercase"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Gallery Images if any */}
        {selectedProject.galleryImages && selectedProject.galleryImages.length > 0 && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl text-white tracking-display-md uppercase border-b border-[#262626] pb-2">
              SYSTEM TELEMETRY & VISUALS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {selectedProject.galleryImages.map((imgUrl, idx) => (
                <div key={idx} className="aspect-[16/10] bg-[#141414] border border-[#262626] overflow-hidden">
                  <img src={imgUrl} alt={`${selectedProject.title} screenshot ${idx + 1}`} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Commission CTA Band */}
        <div className="p-10 bg-[#0d0d0d] border border-[#262626] text-center space-y-6">
          <h3 className="font-display text-3xl text-white tracking-display-md uppercase">
            REQUEST A BESPOKE COMMISSION LIKE {selectedProject.title.toUpperCase()}
          </h3>
          <p className="font-serif-body text-base text-neutral-400 max-w-xl mx-auto">
            Custom engineered platforms built to austere Bugatti standards for high-consequence applications.
          </p>
          <button
            onClick={() => {
              closeProjectDetail();
              toggleSurMesure(true);
            }}
            className="h-11 px-8 rounded-full border border-white text-white font-mono-bugatti text-xs tracking-button uppercase bg-transparent hover:bg-white hover:text-black transition-all cursor-pointer"
          >
            COMMISSION SUR MESURE
          </button>
        </div>
      </div>
    </div>
  );
};
