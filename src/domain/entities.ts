export type ProjectCategory = 
  | 'PROJECTS'
  | 'ENGINEERING'
  | 'AGENCY'
  | 'SUR_MESURE';

export interface TechnicalSpec {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string; // e.g. "Pentraq", "Aura", "MenoSpot", "VITA"
  category: ProjectCategory;
  categoryLabel: string; // e.g. "PENETRATION TESTING SAAS", "FINTECH & LIFESTYLE", "WOMEN-ONLY SAFETY MAPPING"
  tagline: string;
  description: string;
  fullCaseStudy: string;
  year: string;
  client: string;
  role: string;
  heroImage: string;
  galleryImages: string[];
  techStack: string[];
  specifications: TechnicalSpec[];
  featuredInHero?: boolean;
  featuredInGrid?: boolean;
  featuredInLifestyle?: boolean;
  featuredInMaison?: boolean;
  liveUrl?: string;
  githubUrl?: string;
}

export interface BespokeInquiry {
  id: string;
  name: string;
  email: string;
  company?: string;
  projectType: 'SaaS Architecture' | 'Fintech & Security' | 'Blockchain / Web3' | 'Luxury Web Platform' | 'Custom Commission';
  timeline: 'Immediate (1-2 months)' | 'Standard (3-4 months)' | 'Bespoke (6+ months)';
  budgetRange: '$25,000 - $50,000' | '$50,000 - $100,000' | '$100,000+';
  specifications: string[];
  notes: string;
  createdAt: string;
}

export interface SearchQuery {
  term: string;
  categoryFilter?: ProjectCategory | 'ALL';
}
