import { Project, ProjectCategory, BespokeInquiry } from '../domain/entities';
import { ALL_PROJECTS } from '../domain/constants';

const BESPOKE_STORAGE_KEY = 'jeski_studios_bespoke_inquiries';

export class PortfolioRepository {
  public static getAllProjects(): Project[] {
    return ALL_PROJECTS;
  }

  public static getProjectById(id: string): Project | undefined {
    return ALL_PROJECTS.find(p => p.id === id);
  }

  public static getProjectsByCategory(category: ProjectCategory): Project[] {
    return ALL_PROJECTS.filter(p => p.category === category);
  }

  public static searchProjects(queryStr: string, categoryFilter?: ProjectCategory | 'ALL'): Project[] {
    const term = queryStr.trim().toLowerCase();
    
    return ALL_PROJECTS.filter(p => {
      const matchesCategory = !categoryFilter || categoryFilter === 'ALL' || p.category === categoryFilter;
      if (!matchesCategory) return false;

      if (!term) return true;

      const titleMatch = p.title.toLowerCase().includes(term);
      const catMatch = p.categoryLabel.toLowerCase().includes(term);
      const taglineMatch = p.tagline.toLowerCase().includes(term);
      const descMatch = p.description.toLowerCase().includes(term);
      const techMatch = p.techStack.some(tech => tech.toLowerCase().includes(term));

      return titleMatch || catMatch || taglineMatch || descMatch || techMatch;
    });
  }

  public static saveBespokeInquiry(inquiryData: Omit<BespokeInquiry, 'id' | 'createdAt'>): BespokeInquiry {
    const newInquiry: BespokeInquiry = {
      ...inquiryData,
      id: `inq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      createdAt: new Date().toISOString()
    };

    try {
      const existingRaw = localStorage.getItem(BESPOKE_STORAGE_KEY);
      const existing: BespokeInquiry[] = existingRaw ? JSON.parse(existingRaw) : [];
      existing.unshift(newInquiry);
      localStorage.setItem(BESPOKE_STORAGE_KEY, JSON.stringify(existing));
    } catch (e) {
      console.warn('Could not save inquiry to local storage', e);
    }

    return newInquiry;
  }

  public static getSavedInquiries(): BespokeInquiry[] {
    try {
      const raw = localStorage.getItem(BESPOKE_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }
}
