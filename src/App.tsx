import React from 'react';
import { OariProvider, useOari } from './context/OariContext';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { DirectoratesView } from './components/DirectoratesView';
import { CentersView } from './components/CentersView';
import { ProjectsView } from './components/ProjectsView';
import { TechnologiesView } from './components/TechnologiesView';
import { AnnouncementsView } from './components/AnnouncementsView';
import { LiveSheetSimulator } from './components/LiveSheetSimulator';
import { SheetsSyncModal } from './components/SheetsSyncModal';
import { AiAssistantModal } from './components/AiAssistantModal';
import { AdminAuthModal } from './components/AdminAuthModal';
import { Footer } from './components/Footer';

const AppContent: React.FC = () => {
  const { activeTab } = useOari();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans flex flex-col justify-between selection:bg-emerald-200">
      <div>
        <Header />

        <main>
          {activeTab === 'home' && (
            <div className="space-y-4">
              <HeroBanner />
              <AnnouncementsView />
              <DirectoratesView />
              <CentersView />
            </div>
          )}

          {activeTab === 'directorates' && <DirectoratesView />}
          {activeTab === 'centers' && <CentersView />}
          {activeTab === 'projects' && <ProjectsView />}
          {activeTab === 'technologies' && <TechnologiesView />}
          {activeTab === 'announcements' && <AnnouncementsView />}
          {activeTab === 'simulator' && <LiveSheetSimulator />}
        </main>
      </div>

      {/* Global Modals */}
      <SheetsSyncModal />
      <AiAssistantModal />
      <AdminAuthModal />

      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <OariProvider>
      <AppContent />
    </OariProvider>
  );
}
