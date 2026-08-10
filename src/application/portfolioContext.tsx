import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Project, ProjectCategory, BespokeInquiry } from '../domain/entities';
import { PortfolioRepository } from '../infrastructure/portfolioRepository';

interface PortfolioContextType {
  projects: Project[];
  filteredProjects: Project[];
  selectedProject: Project | null;
  activeCategory: ProjectCategory | 'ALL';
  searchQuery: string;
  isNavOpen: boolean;
  isSearchOpen: boolean;
  isSurMesureOpen: boolean;
  isContactOpen: boolean;
  isAudioPlaying: boolean;
  savedInquiriesCount: number;

  openProjectDetail: (projectId: string) => void;
  closeProjectDetail: () => void;
  setActiveCategory: (category: ProjectCategory | 'ALL') => void;
  setSearchQuery: (query: string) => void;
  toggleNav: (force?: boolean) => void;
  toggleSearch: (force?: boolean) => void;
  toggleSurMesure: (force?: boolean) => void;
  toggleContact: (force?: boolean) => void;
  toggleAudio: () => void;
  submitBespokeInquiry: (inquiry: Omit<BespokeInquiry, 'id' | 'createdAt'>) => BespokeInquiry;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [projects] = useState<Project[]>(() => PortfolioRepository.getAllProjects());
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  const [isNavOpen, setIsNavOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isSurMesureOpen, setIsSurMesureOpen] = useState<boolean>(false);
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);
  const [oscillator, setOscillator] = useState<OscillatorNode | null>(null);

  const [savedInquiriesCount, setSavedInquiriesCount] = useState<number>(() => {
    return PortfolioRepository.getSavedInquiries().length;
  });

  const filteredProjects = PortfolioRepository.searchProjects(searchQuery, activeCategory);

  const openProjectDetail = useCallback((projectId: string) => {
    const p = PortfolioRepository.getProjectById(projectId);
    if (p) {
      setSelectedProject(p);
      setIsNavOpen(false);
      setIsSearchOpen(false);
    }
  }, []);

  const closeProjectDetail = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const toggleNav = useCallback((force?: boolean) => {
    setIsNavOpen(prev => force !== undefined ? force : !prev);
  }, []);

  const toggleSearch = useCallback((force?: boolean) => {
    setIsSearchOpen(prev => force !== undefined ? force : !prev);
  }, []);

  const toggleSurMesure = useCallback((force?: boolean) => {
    setIsSurMesureOpen(prev => force !== undefined ? force : !prev);
  }, []);

  const toggleContact = useCallback((force?: boolean) => {
    setIsContactOpen(prev => force !== undefined ? force : !prev);
  }, []);

  // Web Audio ambient luxury hum (gentle, warm low-frequency drone simulating hypercar idle)
  const toggleAudio = useCallback(() => {
    if (isAudioPlaying) {
      if (oscillator) {
        try {
          oscillator.stop();
        } catch (e) { /* ignore */ }
      }
      setIsAudioPlaying(false);
    } else {
      try {
        const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(55, ctx.currentTime); // Low A hum
        
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.03, ctx.currentTime + 2); // Subtle warm volume

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        setAudioCtx(ctx);
        setOscillator(osc);
        setIsAudioPlaying(true);
      } catch (e) {
        console.warn('Audio Context initialization blocked or unsupported', e);
      }
    }
  }, [isAudioPlaying, oscillator]);

  const submitBespokeInquiry = useCallback((inquiryData: Omit<BespokeInquiry, 'id' | 'createdAt'>) => {
    const saved = PortfolioRepository.saveBespokeInquiry(inquiryData);
    setSavedInquiriesCount(prev => prev + 1);
    return saved;
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        projects,
        filteredProjects,
        selectedProject,
        activeCategory,
        searchQuery,
        isNavOpen,
        isSearchOpen,
        isSurMesureOpen,
        isContactOpen,
        isAudioPlaying,
        savedInquiriesCount,

        openProjectDetail,
        closeProjectDetail,
        setActiveCategory,
        setSearchQuery,
        toggleNav,
        toggleSearch,
        toggleSurMesure,
        toggleContact,
        toggleAudio,
        submitBespokeInquiry
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
