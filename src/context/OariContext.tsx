import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import {
  Directorate,
  ResearchCenter,
  ResearchProject,
  Announcement,
  TechnologyReleased,
  SheetSyncConfig,
  SyncLogEntry,
  HeroOverview
} from '../types/oari';
import {
  INITIAL_DIRECTORATES,
  INITIAL_RESEARCH_CENTERS,
  INITIAL_PROJECTS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_TECHNOLOGIES
} from '../data/initialOariData';
import {
  fetchSheetTabCSV,
  parseCSV,
  mapRowsToAnnouncements,
  mapRowsToProjects,
  mapRowsToTechnologies,
  mapRowsToDirectorates,
  mapRowsToCenters
} from '../services/sheetsSync';

interface OariContextType {
  directorates: Directorate[];
  centers: ResearchCenter[];
  projects: ResearchProject[];
  announcements: Announcement[];
  technologies: TechnologyReleased[];
  heroOverview: HeroOverview;
  syncConfig: SheetSyncConfig;
  syncStatus: 'idle' | 'syncing' | 'connected' | 'error' | 'offline';
  lastSyncedAt: string | null;
  syncLogs: SyncLogEntry[];
  language: 'en' | 'om';
  searchQuery: string;
  selectedDirectorateId: string | null;
  selectedCenterId: string | null;
  activeTab: string;
  isSyncModalOpen: boolean;
  isAiModalOpen: boolean;
  isAdminAuthModalOpen: boolean;
  isAdminLoggedIn: boolean;
  adminUser: string | null;
  adminModalReason: string;
  userAccessToken: string | null;
  setLanguage: (lang: 'en' | 'om') => void;
  setSearchQuery: (q: string) => void;
  setSelectedDirectorateId: (id: string | null) => void;
  setSelectedCenterId: (id: string | null) => void;
  setActiveTab: (tab: string) => void;
  setIsSyncModalOpen: (open: boolean) => void;
  setIsAiModalOpen: (open: boolean) => void;
  setIsAdminAuthModalOpen: (open: boolean) => void;
  setUserAccessToken: (token: string | null) => void;
  loginAdmin: (username: string, pass: string) => { success: boolean; message?: string };
  logoutAdmin: () => void;
  requireAdmin: (action: () => void, reason?: string) => void;
  updateSyncConfig: (configPartial: Partial<SheetSyncConfig>) => void;
  triggerSync: () => Promise<void>;
  addCustomRow: (type: 'announcements' | 'projects' | 'technologies' | 'directorates' | 'centers', data: any) => void;
  deleteRow: (type: 'announcements' | 'projects' | 'technologies' | 'directorates' | 'centers', id: string) => void;
  updateCenter: (id: string, updatedData: Partial<ResearchCenter>) => void;
  updateDirectorate: (id: string, updatedData: Partial<Directorate>) => void;
  updateAnnouncement: (id: string, updatedData: Partial<Announcement>) => void;
  updateHeroOverview: (updatedData: Partial<HeroOverview>) => void;
  resetToDefaults: () => void;
}

const DEFAULT_HERO_OVERVIEW: HeroOverview = {
  titleEn: 'Empowering Oromia Through Agricultural Science & Innovation',
  titleOm: 'Saayinsii fi Saayinsii Qonnaatiin Oromiyaa Misoomsuu',
  descEn: 'Oromia Agricultural Research Institute (Insiititiyuutii Qorannoo Qonna Oromiyaa - IQQO) coordinates multi-disciplinary agricultural research across 10 Directorates and 18 Research Centers + 1 HQ (Finfinnee) to ensure food security, climate resilience, and agro-industrial transformation.',
  descOm: 'Insiititiyuutii Qorannoo Qonna Oromiyaa (IQQO) qorannoo qonnaa damee 10 fi wiirtulee qorannoo 18 + Teessoo 1 (Finfinnee) irratti qorannoo saayinsii geggeessuudhaan nyaata wabii mirkaneessuu fi qonna ammayyeessuu irratti hojjetaa jira.'
};

const DEFAULT_SYNC_CONFIG: SheetSyncConfig = {
  spreadsheetId: '15pdoy_--6WBMMXz31We5vvrGwxqGXPWRWiY5VyvHrhI',
  sheetUrl: 'https://docs.google.com/spreadsheets/d/15pdoy_--6WBMMXz31We5vvrGwxqGXPWRWiY5VyvHrhI/edit?usp=sharing',
  autoSyncEnabled: true,
  syncIntervalSeconds: 15,
  tabMapping: {
    announcementsTab: 'Announcements',
    projectsTab: 'Research_Projects',
    technologiesTab: 'Technologies',
    directoratesTab: 'Directorate_Updates',
    centersTab: 'Center_Stats'
  },
  mode: 'public-csv'
};

const OariContext = createContext<OariContextType | undefined>(undefined);

export const OariProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [directorates, setDirectorates] = useState<Directorate[]>(() => {
    const saved = localStorage.getItem('oari_custom_directorates');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return INITIAL_DIRECTORATES;
  });

  const [centers, setCenters] = useState<ResearchCenter[]>(() => {
    const saved = localStorage.getItem('oari_custom_centers');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return INITIAL_RESEARCH_CENTERS;
  });

  const [projects, setProjects] = useState<ResearchProject[]>(INITIAL_PROJECTS);
  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem('oari_custom_announcements');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return INITIAL_ANNOUNCEMENTS;
  });
  const [technologies, setTechnologies] = useState<TechnologyReleased[]>(INITIAL_TECHNOLOGIES);

  const [heroOverview, setHeroOverview] = useState<HeroOverview>(() => {
    const saved = localStorage.getItem('oari_hero_overview');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return DEFAULT_HERO_OVERVIEW;
  });

  // Persist local custom updates to Centers, Directorates, Hero Overview, & Announcements
  useEffect(() => {
    localStorage.setItem('oari_custom_directorates', JSON.stringify(directorates));
  }, [directorates]);

  useEffect(() => {
    localStorage.setItem('oari_custom_centers', JSON.stringify(centers));
  }, [centers]);

  useEffect(() => {
    localStorage.setItem('oari_hero_overview', JSON.stringify(heroOverview));
  }, [heroOverview]);

  useEffect(() => {
    localStorage.setItem('oari_custom_announcements', JSON.stringify(announcements));
  }, [announcements]);

  const [syncConfig, setSyncConfig] = useState<SheetSyncConfig>(() => {
    const saved = localStorage.getItem('oari_sheet_sync_config');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.spreadsheetId === '1OARI_LIVE_DEMO_SHEET_ID_2026' || !parsed.spreadsheetId) {
          return DEFAULT_SYNC_CONFIG;
        }
        return parsed;
      } catch (e) {
        return DEFAULT_SYNC_CONFIG;
      }
    }
    return DEFAULT_SYNC_CONFIG;
  });

  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'connected' | 'error' | 'offline'>('connected');
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(new Date().toLocaleTimeString());
  const [syncLogs, setSyncLogs] = useState<SyncLogEntry[]>([
    {
      id: 'log-0',
      timestamp: new Date().toLocaleTimeString(),
      type: 'info',
      message: 'OARI system loaded with Google Sheet ID (15pdoy_--6WBMMXz31We5vvrGwxqGXPWRWiY5VyvHrhI).',
      recordsUpdated: 0
    }
  ]);

  const [language, setLanguage] = useState<'en' | 'om'>('en');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDirectorateId, setSelectedDirectorateId] = useState<string | null>(null);
  const [selectedCenterId, setSelectedCenterId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isSyncModalOpen, setIsSyncModalOpen] = useState<boolean>(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);
  const [userAccessToken, setUserAccessToken] = useState<string | null>(null);

  // Admin Auth States
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('oari_admin_logged_in') === 'true';
  });
  const [adminUser, setAdminUser] = useState<string | null>(() => {
    return localStorage.getItem('oari_admin_user') || (localStorage.getItem('oari_admin_logged_in') === 'true' ? 'admin' : null);
  });
  const [isAdminAuthModalOpen, setIsAdminAuthModalOpen] = useState<boolean>(false);
  const [adminModalReason, setAdminModalReason] = useState<string>('');
  const [pendingAdminAction, setPendingAdminAction] = useState<(() => void) | null>(null);

  // Save config
  useEffect(() => {
    localStorage.setItem('oari_sheet_sync_config', JSON.stringify(syncConfig));
  }, [syncConfig]);

  const addSyncLog = useCallback((type: SyncLogEntry['type'], message: string, recordsUpdated: number = 0) => {
    const newEntry: SyncLogEntry = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      type,
      message,
      recordsUpdated
    };
    setSyncLogs(prev => [newEntry, ...prev.slice(0, 29)]);
  }, []);

  const triggerSync = useCallback(async () => {
    if (!syncConfig.spreadsheetId || syncConfig.mode === 'demo-simulator') {
      setSyncStatus('connected');
      setLastSyncedAt(new Date().toLocaleTimeString());
      addSyncLog('info', 'Synced local demo state & simulator entries.', announcements.length + projects.length + technologies.length);
      return;
    }

    setSyncStatus('syncing');
    try {
      let totalRecords = 0;

      // 1. Sync Announcements Tab
      try {
        const annCsv = await fetchSheetTabCSV(syncConfig.spreadsheetId, syncConfig.tabMapping.announcementsTab, userAccessToken || undefined);
        const annRows = parseCSV(annCsv);
        if (annRows.length > 0) {
          const mappedAnn = mapRowsToAnnouncements(annRows);
          setAnnouncements(mappedAnn);
          totalRecords += mappedAnn.length;
        }
      } catch (e: any) {
        console.warn('Could not sync announcements tab:', e.message);
      }

      // 2. Sync Projects Tab
      try {
        const projCsv = await fetchSheetTabCSV(syncConfig.spreadsheetId, syncConfig.tabMapping.projectsTab, userAccessToken || undefined);
        const projRows = parseCSV(projCsv);
        if (projRows.length > 0) {
          const mappedProj = mapRowsToProjects(projRows);
          setProjects(mappedProj);
          totalRecords += mappedProj.length;
        }
      } catch (e: any) {
        console.warn('Could not sync projects tab:', e.message);
      }

      // 3. Sync Technologies Tab
      try {
        const techCsv = await fetchSheetTabCSV(syncConfig.spreadsheetId, syncConfig.tabMapping.technologiesTab, userAccessToken || undefined);
        const techRows = parseCSV(techCsv);
        if (techRows.length > 0) {
          const mappedTech = mapRowsToTechnologies(techRows);
          setTechnologies(mappedTech);
          totalRecords += mappedTech.length;
        }
      } catch (e: any) {
        console.warn('Could not sync technologies tab:', e.message);
      }

      // 4. Sync Directorates Tab (if present in Sheet)
      try {
        const dirCsv = await fetchSheetTabCSV(syncConfig.spreadsheetId, syncConfig.tabMapping.directoratesTab || 'Directorates', userAccessToken || undefined);
        const dirRows = parseCSV(dirCsv);
        if (dirRows.length > 0) {
          const mappedDir = mapRowsToDirectorates(dirRows);
          setDirectorates(mappedDir);
          totalRecords += mappedDir.length;
        }
      } catch (e: any) {
        console.warn('Could not sync directorates tab:', e.message);
      }

      // 5. Sync Research Centers Tab (if present in Sheet)
      try {
        const centerCsv = await fetchSheetTabCSV(syncConfig.spreadsheetId, syncConfig.tabMapping.centersTab || 'Research_Centers', userAccessToken || undefined);
        const centerRows = parseCSV(centerCsv);
        if (centerRows.length > 0) {
          const mappedCenters = mapRowsToCenters(centerRows);
          setCenters(mappedCenters);
          totalRecords += mappedCenters.length;
        }
      } catch (e: any) {
        console.warn('Could not sync research centers tab:', e.message);
      }

      setSyncStatus('connected');
      setLastSyncedAt(new Date().toLocaleTimeString());
      addSyncLog('success', `Real-time sync complete from Google Sheet (${syncConfig.spreadsheetId}).`, totalRecords);
    } catch (err: any) {
      setSyncStatus('error');
      addSyncLog('error', `Sync failed: ${err.message || 'Sheet connection error'}`);
    }
  }, [syncConfig, userAccessToken, addSyncLog, announcements.length, projects.length, technologies.length]);

  // Auto-sync polling loop
  useEffect(() => {
    if (!syncConfig.autoSyncEnabled) return;

    const intervalMs = (syncConfig.syncIntervalSeconds || 15) * 1000;
    const timer = setInterval(() => {
      triggerSync();
    }, intervalMs);

    return () => clearInterval(timer);
  }, [syncConfig.autoSyncEnabled, syncConfig.syncIntervalSeconds, triggerSync]);

  const updateSyncConfig = useCallback((configPartial: Partial<SheetSyncConfig>) => {
    setSyncConfig(prev => ({ ...prev, ...configPartial }));
    addSyncLog('info', 'Updated Google Sheets integration parameters.');
  }, [addSyncLog]);

  const addCustomRow = useCallback((type: 'announcements' | 'projects' | 'technologies' | 'directorates' | 'centers', data: any) => {
    const timestamp = new Date().toISOString().split('T')[0];
    if (type === 'announcements') {
      const newAnn: Announcement = {
        id: `custom-ann-${Date.now()}`,
        title: data.title || 'New Field Advisory from Google Sheet',
        titleOromo: data.titleOromo || data.title || 'Oduu Haarawaa',
        category: data.category || 'Institutional Update',
        sourceLocation: data.sourceLocation || 'OARI Headquarters',
        date: timestamp,
        content: data.content || 'Dynamic live content pushed from Google Sheet row update.',
        isUrgent: data.isUrgent || false,
        imageUrl: data.imageUrl || data.image || data.picture || ''
      };
      setAnnouncements(prev => [newAnn, ...prev]);
      addSyncLog('success', `Added new Announcement row: "${newAnn.title}"`, 1);
    } else if (type === 'projects') {
      const newProj: ResearchProject = {
        id: `custom-proj-${Date.now()}`,
        title: data.title || 'New Research Trial',
        directorateId: 'crop-research',
        directorateName: data.directorateName || 'Crop Research Directorate',
        centerId: 'bako-agricultural',
        centerName: data.centerName || 'Bako Agricultural Research Center',
        leadScientist: data.leadScientist || 'Dr. OARI Lead',
        status: data.status || 'Field Testing',
        commodities: data.commodities ? (typeof data.commodities === 'string' ? data.commodities.split(',') : data.commodities) : ['Crop Variety'],
        impactSummary: data.impactSummary || 'Live dynamic project update synced from sheet.',
        startDate: timestamp,
        targetCompletion: '2027-12-31',
        budgetETB: data.budgetETB || '5,000,000',
        fundingSource: data.fundingSource || 'IQQO Core Fund',
        lastUpdated: timestamp
      };
      setProjects(prev => [newProj, ...prev]);
      addSyncLog('success', `Added new Research Project row: "${newProj.title}"`, 1);
    } else if (type === 'technologies') {
      const newTech: TechnologyReleased = {
        id: `custom-tech-${Date.now()}`,
        name: data.name || 'New Released Technology Package',
        category: data.category || 'Crop Variety',
        releasingCenter: data.releasingCenter || 'Sinana Agricultural Research Center',
        releaseYear: 2026,
        targetAgroEcology: data.targetAgroEcology || 'Highland Cool Humid',
        yieldPotential: data.yieldPotential || '6.2 t/ha',
        description: data.description || 'Newly certified technology package.'
      };
      setTechnologies(prev => [newTech, ...prev]);
      addSyncLog('success', `Added new Technology row: "${newTech.name}"`, 1);
    } else if (type === 'directorates') {
      const newDir: Directorate = {
        id: `custom-dir-${Date.now()}`,
        name: data.name || 'New Research Directorate',
        nameOromo: data.nameOromo || data.name || 'Qorannoo Haarawaa',
        description: data.description || 'Directing specialized regional agricultural research initiatives.',
        head: data.head || 'Dr. Directorate Director',
        email: data.email || 'directorate@oari.gov.et',
        researchFocus: data.researchFocus ? (typeof data.researchFocus === 'string' ? data.researchFocus.split(',') : data.researchFocus) : ['Agronomy'],
        activeProjectsCount: parseInt(data.activeProjectsCount) || 4,
        technologiesReleasedCount: parseInt(data.technologiesReleasedCount) || 8,
        iconName: 'Sprout'
      };
      setDirectorates(prev => [newDir, ...prev]);
      addSyncLog('success', `Added new Directorate row: "${newDir.name}"`, 1);
    } else if (type === 'centers') {
      const newCenter: ResearchCenter = {
        id: `custom-center-${Date.now()}`,
        name: data.name || 'New Research Center',
        nameOromo: data.nameOromo || data.name || 'Wiirtuu Qorannoo',
        type: data.type || 'Research Center',
        zone: data.zone || 'Oromia Region',
        location: data.location || data.name || 'Oromia',
        establishedYear: parseInt(data.establishedYear) || 2024,
        mandate: data.mandate || 'Agricultural research and development center.',
        directorName: data.directorName || 'Dr. Center Director',
        contactEmail: data.contactEmail || 'center@oari.gov.et',
        contactPhone: data.contactPhone || '+251 11 000 0000',
        coordinates: { lat: parseFloat(data.lat) || 8.5, lng: parseFloat(data.lng) || 38.8 },
        activeProjects: parseInt(data.activeProjects) || 6,
        staffCount: parseInt(data.staffCount) || 35,
        featuredCommodities: data.featuredCommodities ? (typeof data.featuredCommodities === 'string' ? data.featuredCommodities.split(',') : data.featuredCommodities) : ['Crop', 'Livestock']
      };
      setCenters(prev => [newCenter, ...prev]);
      addSyncLog('success', `Added new Research Center row: "${newCenter.name}"`, 1);
    }
  }, [addSyncLog]);

  const deleteRow = useCallback((type: 'announcements' | 'projects' | 'technologies' | 'directorates' | 'centers', id: string) => {
    if (type === 'announcements') {
      setAnnouncements(prev => prev.filter(item => item.id !== id));
    } else if (type === 'projects') {
      setProjects(prev => prev.filter(item => item.id !== id));
    } else if (type === 'technologies') {
      setTechnologies(prev => prev.filter(item => item.id !== id));
    } else if (type === 'directorates') {
      setDirectorates(prev => prev.filter(item => item.id !== id));
    } else if (type === 'centers') {
      setCenters(prev => prev.filter(item => item.id !== id));
    }
    addSyncLog('info', `Removed item ID: ${id} from live portal view.`);
  }, [addSyncLog]);

  const updateCenter = useCallback((id: string, updatedData: Partial<ResearchCenter>) => {
    setCenters(prev => prev.map(c => c.id === id ? { ...c, ...updatedData } : c));
    addSyncLog('success', `Updated Research Center details for ID: ${id}`);
  }, [addSyncLog]);

  const updateDirectorate = useCallback((id: string, updatedData: Partial<Directorate>) => {
    setDirectorates(prev => prev.map(d => d.id === id ? { ...d, ...updatedData } : d));
    addSyncLog('success', `Updated Directorate details for ID: ${id}`);
  }, [addSyncLog]);

  const updateAnnouncement = useCallback((id: string, updatedData: Partial<Announcement>) => {
    setAnnouncements(prev => prev.map(a => a.id === id ? { ...a, ...updatedData } : a));
    addSyncLog('success', `Updated Announcement for ID: ${id}`);
  }, [addSyncLog]);

  const updateHeroOverview = useCallback((updatedData: Partial<HeroOverview>) => {
    setHeroOverview(prev => ({ ...prev, ...updatedData }));
    addSyncLog('success', 'Updated portal Hero Overview header content.');
  }, [addSyncLog]);

  const resetToDefaults = useCallback(() => {
    setProjects(INITIAL_PROJECTS);
    setAnnouncements(INITIAL_ANNOUNCEMENTS);
    setTechnologies(INITIAL_TECHNOLOGIES);
    setDirectorates(INITIAL_DIRECTORATES);
    setCenters(INITIAL_RESEARCH_CENTERS);
    setHeroOverview(DEFAULT_HERO_OVERVIEW);
    setSyncConfig(DEFAULT_SYNC_CONFIG);
    localStorage.removeItem('oari_custom_directorates');
    localStorage.removeItem('oari_custom_centers');
    localStorage.removeItem('oari_hero_overview');
    localStorage.removeItem('oari_custom_announcements');
    addSyncLog('info', 'Reset state to default OARI datasets.');
  }, [addSyncLog]);

  const loginAdmin = useCallback((username: string, pass: string) => {
    const validUser = 'iqqo2026';
    const validPass = 'Get@iqqo';

    if (username.trim().toLowerCase() === validUser.toLowerCase() && pass.trim() === validPass) {
      setIsAdminLoggedIn(true);
      setAdminUser(username);
      localStorage.setItem('oari_admin_logged_in', 'true');
      localStorage.setItem('oari_admin_user', username);
      addSyncLog('info', `Admin user "${username}" authenticated successfully.`);
      if (pendingAdminAction) {
        pendingAdminAction();
        setPendingAdminAction(null);
      }
      return { success: true };
    }
    return { success: false, message: 'Invalid admin username or password.' };
  }, [addSyncLog, pendingAdminAction]);

  const logoutAdmin = useCallback(() => {
    setIsAdminLoggedIn(false);
    setAdminUser(null);
    localStorage.removeItem('oari_admin_logged_in');
    localStorage.removeItem('oari_admin_user');
    addSyncLog('info', 'Admin user signed out.');
  }, [addSyncLog]);

  const requireAdmin = useCallback((action: () => void, reason: string = 'Administrative authentication required to perform this action.') => {
    if (isAdminLoggedIn) {
      action();
    } else {
      setAdminModalReason(reason);
      setPendingAdminAction(() => action);
      setIsAdminAuthModalOpen(true);
    }
  }, [isAdminLoggedIn]);

  // Initial Sync on Mount
  useEffect(() => {
    triggerSync();
  }, []);

  return (
    <OariContext.Provider
      value={{
        directorates,
        centers,
        projects,
        announcements,
        technologies,
        heroOverview,
        syncConfig,
        syncStatus,
        lastSyncedAt,
        syncLogs,
        language,
        searchQuery,
        selectedDirectorateId,
        selectedCenterId,
        activeTab,
        isSyncModalOpen,
        isAiModalOpen,
        isAdminAuthModalOpen,
        isAdminLoggedIn,
        adminUser,
        adminModalReason,
        userAccessToken,
        setLanguage,
        setSearchQuery,
        setSelectedDirectorateId,
        setSelectedCenterId,
        setActiveTab,
        setIsSyncModalOpen,
        setIsAiModalOpen,
        setIsAdminAuthModalOpen,
        setUserAccessToken,
        loginAdmin,
        logoutAdmin,
        requireAdmin,
        updateSyncConfig,
        triggerSync,
        addCustomRow,
        deleteRow,
        updateCenter,
        updateDirectorate,
        updateAnnouncement,
        updateHeroOverview,
        resetToDefaults
      }}
    >
      {children}
    </OariContext.Provider>
  );
};

export const useOari = () => {
  const context = useContext(OariContext);
  if (!context) {
    throw new Error('useOari must be used within an OariProvider');
  }
  return context;
};
