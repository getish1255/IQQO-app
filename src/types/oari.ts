export interface Directorate {
  id: string;
  name: string;
  nameOromo: string;
  description: string;
  head: string;
  email: string;
  researchFocus: string[];
  activeProjectsCount: number;
  technologiesReleasedCount: number;
  iconName: string;
}

export interface ResearchCenter {
  id: string;
  name: string;
  nameOromo: string;
  type: 'HQ' | 'Research Center' | 'Soil Center' | 'Engineering Center';
  zone: string;
  location: string;
  establishedYear: number;
  mandate: string;
  directorName: string;
  contactEmail: string;
  contactPhone: string;
  coordinates: { lat: number; lng: number };
  activeProjects: number;
  staffCount: number;
  featuredCommodities: string[];
}

export interface ResearchProject {
  id: string;
  title: string;
  directorateId: string;
  directorateName: string;
  centerId: string;
  centerName: string;
  leadScientist: string;
  status: 'Ongoing' | 'Completed' | 'Field Testing' | 'Scaling Up';
  commodities: string[];
  impactSummary: string;
  startDate: string;
  targetCompletion: string;
  budgetETB: string;
  fundingSource: string;
  lastUpdated: string;
}

export interface HeroOverview {
  titleEn: string;
  titleOm: string;
  descEn: string;
  descOm: string;
}

export interface Announcement {
  id: string;
  title: string;
  titleOromo: string;
  category: 'Research Breakthrough' | 'Technology Release' | 'Field Day' | 'Call for Proposals' | 'Institutional Update';
  sourceLocation: string;
  date: string;
  content: string;
  isUrgent: boolean;
  imageUrl?: string;
  sheetRowIndex?: number;
}

export interface TechnologyReleased {
  id: string;
  name: string;
  category: 'Crop Variety' | 'Livestock Breed' | 'Farm Machinery' | 'Soil Management' | 'Food Product' | 'Biotech Solution';
  releasingCenter: string;
  releaseYear: number;
  targetAgroEcology: string;
  yieldPotential: string;
  description: string;
}

export interface SheetTabMapping {
  announcementsTab: string;
  projectsTab: string;
  technologiesTab: string;
  directoratesTab: string;
  centersTab: string;
}

export interface SheetSyncConfig {
  spreadsheetId: string;
  sheetUrl: string;
  autoSyncEnabled: boolean;
  syncIntervalSeconds: number; // e.g. 10, 30, 60
  tabMapping: SheetTabMapping;
  mode: 'public-csv' | 'oauth-api' | 'demo-simulator';
}

export interface SyncLogEntry {
  id: string;
  timestamp: string;
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
  recordsUpdated: number;
}
