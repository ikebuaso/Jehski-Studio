import React, { useState } from 'react';
import { usePortfolio } from '../application/portfolioContext';
import { X, Check, Sparkles, Send } from 'lucide-react';

export const SurMesureWizardModal: React.FC = () => {
  const { isSurMesureOpen, toggleSurMesure, submitBespokeInquiry } = usePortfolio();

  const [projectType, setProjectType] = useState<'SaaS Architecture' | 'Fintech & Security' | 'Blockchain / Web3' | 'Luxury Web Platform' | 'Custom Commission'>('SaaS Architecture');
  const [timeline, setTimeline] = useState<'Immediate (1-2 months)' | 'Standard (3-4 months)' | 'Bespoke (6+ months)'>('Standard (3-4 months)');
  const [budgetRange, setBudgetRange] = useState<'$25,000 - $50,000' | '$50,000 - $100,000' | '$100,000+'>('$50,000 - $100,000');
  const [selectedSpecs, setSelectedSpecs] = useState<string[]>([
    'Offensive Security Audit',
    'Dark Mode Minimalist Canvas'
  ]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isSurMesureOpen) return null;

  const specOptions = [
    'Offensive Security Audit',
    'Sub-millisecond Microservice API',
    'Zero-Knowledge Proof Verification',
    'EVM Smart Contract Architecture',
    '3D WebGL / Photogrammetry Showcase',
    'IoT Fleet & BLE Telemetry Protocol',
    'Ultra-High-Throughput Financial Switch',
    'Dark Mode Minimalist Canvas'
  ];

  const toggleSpec = (spec: string) => {
    if (selectedSpecs.includes(spec)) {
      setSelectedSpecs(selectedSpecs.filter(s => s !== spec));
    } else {
      setSelectedSpecs([...selectedSpecs, spec]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    submitBespokeInquiry({
      name,
      email,
      company,
      projectType,
      timeline,
      budgetRange,
      specifications: selectedSpecs,
      notes
    });

    setIsSubmitted(true);
  };

  const resetForm = () => {
    setIsSubmitted(false);
    toggleSurMesure(false);
  };

  return (
    <div
      id="sur-mesure-wizard-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/95 backdrop-blur-xl flex flex-col items-center justify-start text-white animate-in fade-in duration-300"
    >
      {/* Header */}
      <div className="sticky top-0 z-50 w-full bg-black/90 border-b border-[#262626] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-white" />
          <span className="font-display text-base text-white tracking-display-sm uppercase">
            JESKI SUR MESURE — BESPOKE COMMISSION
          </span>
        </div>

        <button
          onClick={resetForm}
          className="w-10 h-10 rounded-full border border-white/20 hover:border-white flex items-center justify-center text-white transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="w-full max-w-4xl mx-auto px-6 py-12 space-y-12">
        {isSubmitted ? (
          <div className="p-12 bg-[#0d0d0d] border border-[#262626] text-center space-y-6 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full border border-white flex items-center justify-center mx-auto text-white">
              <Check className="w-8 h-8" />
            </div>
            <h2 className="font-display text-4xl text-white tracking-display-md uppercase">
              COMMISSION INQUIRY TRANSMITTED
            </h2>
            <p className="font-serif-body text-lg text-neutral-300 max-w-lg mx-auto">
              Your bespoke specifications have been logged into Jeski Studios private portfolio database. Jesse Ikebuaso will review your parameters within 24 hours.
            </p>
            <div className="pt-4">
              <button
                onClick={resetForm}
                className="h-11 px-8 rounded-full border border-white text-white font-mono-bugatti text-xs tracking-button uppercase bg-transparent hover:bg-white hover:text-black transition-all cursor-pointer"
              >
                RETURN TO PORTFOLIO
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-12">
            {/* Step 1: Project Type */}
            <div className="space-y-4">
              <h3 className="font-display text-xl text-white tracking-display-sm uppercase border-b border-[#262626] pb-2">
                1. SELECT ARCHITECTURAL DOMAIN
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {(['SaaS Architecture', 'Fintech & Security', 'Blockchain / Web3', 'Luxury Web Platform', 'Custom Commission'] as const).map((type) => (
                  <button
                    type="button"
                    key={type}
                    onClick={() => setProjectType(type)}
                    className={`p-4 border text-left font-mono-bugatti text-xs tracking-caption uppercase transition-all cursor-pointer ${
                      projectType === type
                        ? 'border-white bg-[#1a1a1a] text-white'
                        : 'border-[#262626] bg-[#0d0d0d] text-neutral-400 hover:border-neutral-500'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Specifications */}
            <div className="space-y-4">
              <h3 className="font-display text-xl text-white tracking-display-sm uppercase border-b border-[#262626] pb-2">
                2. CRAFTSMANSHIP & TECHNICAL MODULES
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {specOptions.map((spec) => {
                  const active = selectedSpecs.includes(spec);
                  return (
                    <button
                      type="button"
                      key={spec}
                      onClick={() => toggleSpec(spec)}
                      className={`p-3 border text-left flex items-center justify-between font-mono-bugatti text-xs tracking-caption uppercase transition-all cursor-pointer ${
                        active
                          ? 'border-white bg-[#1a1a1a] text-white'
                          : 'border-[#262626] bg-[#0d0d0d] text-neutral-500 hover:border-neutral-600'
                      }`}
                    >
                      <span>{spec}</span>
                      {active && <Check className="w-4 h-4 text-white" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Timeline & Budget */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-display text-xl text-white tracking-display-sm uppercase border-b border-[#262626] pb-2">
                  3. TIMELINE EXPECTATION
                </h3>
                <div className="space-y-2">
                  {(['Immediate (1-2 months)', 'Standard (3-4 months)', 'Bespoke (6+ months)'] as const).map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setTimeline(t)}
                      className={`w-full p-3 border text-left font-mono-bugatti text-xs tracking-caption uppercase transition-all cursor-pointer ${
                        timeline === t
                          ? 'border-white bg-[#1a1a1a] text-white'
                          : 'border-[#262626] bg-[#0d0d0d] text-neutral-400'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-xl text-white tracking-display-sm uppercase border-b border-[#262626] pb-2">
                  4. INVESTMENT BRACKET
                </h3>
                <div className="space-y-2">
                  {(['$25,000 - $50,000', '$50,000 - $100,000', '$100,000+'] as const).map((b) => (
                    <button
                      type="button"
                      key={b}
                      onClick={() => setBudgetRange(b)}
                      className={`w-full p-3 border text-left font-mono-bugatti text-xs tracking-caption uppercase transition-all cursor-pointer ${
                        budgetRange === b
                          ? 'border-white bg-[#1a1a1a] text-white'
                          : 'border-[#262626] bg-[#0d0d0d] text-neutral-400'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 4: Contact Information */}
            <div className="space-y-6">
              <h3 className="font-display text-xl text-white tracking-display-sm uppercase border-b border-[#262626] pb-2">
                5. CLIENT CREDENTIALS
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-mono-bugatti text-[10px] text-neutral-400 tracking-caption uppercase block">FULL NAME *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Lord Alexander Vance"
                    className="w-full h-11 bg-transparent border-b border-[#3a3a3a] focus:border-white text-white font-serif-body px-0 text-base focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="font-mono-bugatti text-[10px] text-neutral-400 tracking-caption uppercase block">EMAIL ADDRESS *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vance@privateoffice.com"
                    className="w-full h-11 bg-transparent border-b border-[#3a3a3a] focus:border-white text-white font-serif-body px-0 text-base focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-mono-bugatti text-[10px] text-neutral-400 tracking-caption uppercase block">ORGANIZATION / SYNDICATE</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Jeski Global Capital"
                  className="w-full h-11 bg-transparent border-b border-[#3a3a3a] focus:border-white text-white font-serif-body px-0 text-base focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="font-mono-bugatti text-[10px] text-neutral-400 tracking-caption uppercase block">BESPOKE NOTES & SCOPE DETAILS</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe special architectural or system security requirements..."
                  className="w-full bg-transparent border-b border-[#3a3a3a] focus:border-white text-white font-serif-body p-0 text-base focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Submit */}
            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="h-[44px] px-10 rounded-full border border-white text-white font-mono-bugatti text-xs tracking-button uppercase bg-transparent hover:bg-white hover:text-black transition-all cursor-pointer flex items-center gap-2"
              >
                <span>TRANSMIT COMMISSION</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
