import React from 'react';
import { useOari } from '../context/OariContext';
import {
  Sprout,
  RefreshCw,
  Search,
  Sparkles,
  Layers,
  MapPin,
  FileText,
  Award,
  Bell,
  Table,
  Globe,
  Lock,
  ShieldCheck,
  LogOut
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    language,
    setLanguage,
    searchQuery,
    setSearchQuery,
    activeTab,
    setActiveTab,
    syncStatus,
    lastSyncedAt,
    setIsSyncModalOpen,
    setIsAiModalOpen,
    triggerSync,
    isAdminLoggedIn,
    adminUser,
    setIsAdminAuthModalOpen,
    logoutAdmin
  } = useOari();

  return (
    <header className="sticky top-0 z-40 bg-white text-slate-800 border-b border-emerald-200/80 shadow-xs">
      {/* Top Banner Bar */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-green-950 text-white text-xs py-1.5 px-4 flex flex-wrap items-center justify-between border-b border-emerald-800">
        <div className="flex items-center gap-3">
          <span className="font-bold text-emerald-300 uppercase tracking-wider text-[11px]">
            {language === 'en'
              ? 'Oromia Agricultural Research Institute'
              : 'Insiititiyuutii Qorannoo Qonna Oromiyaa'}
          </span>
          <span className="hidden md:inline text-emerald-500">•</span>
          <span className="hidden md:inline text-emerald-200 text-[11px] font-sans">
            HQ Finfinnee | 10 Directorates | 19 Research Centers & HQ
          </span>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          {/* Live Sync Status Indicator */}
          <button
            onClick={() => setIsSyncModalOpen(true)}
            className="flex items-center gap-1.5 bg-emerald-800/80 hover:bg-emerald-800 text-emerald-100 text-[11px] px-2.5 py-1 rounded-full transition-all border border-emerald-700/80"
            title="Google Sheets Real-time Synchronization"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                syncStatus === 'syncing'
                  ? 'bg-amber-400 animate-ping'
                  : syncStatus === 'connected'
                  ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                  : 'bg-rose-400'
              }`}
            />
            <span className="font-semibold">
              {syncStatus === 'syncing'
                ? 'Syncing Sheet...'
                : syncStatus === 'connected'
                ? `Sheet Connected: Active (${lastSyncedAt || 'Active'})`
                : 'Sheet Disconnected'}
            </span>
            <RefreshCw
              onClick={(e) => {
                e.stopPropagation();
                triggerSync();
              }}
              className={`w-3 h-3 hover:rotate-180 transition-transform ${
                syncStatus === 'syncing' ? 'animate-spin text-amber-300' : 'text-emerald-300'
              }`}
            />
          </button>

          {/* Language Toggle */}
          <button
            onClick={() => setLanguage(language === 'en' ? 'om' : 'en')}
            className="flex items-center gap-1 text-[11px] font-semibold bg-emerald-800/80 hover:bg-emerald-800 px-2.5 py-1 rounded-full border border-emerald-700/80 text-emerald-100"
            title="Switch Language / Afaan Jijjiiri"
          >
            <Globe className="w-3 h-3 text-emerald-300" />
            <span>{language === 'en' ? 'Afaan Oromoo' : 'English'}</span>
          </button>

          {/* Admin Auth Toggle */}
          {isAdminLoggedIn ? (
            <div className="flex items-center gap-1.5 bg-emerald-700 text-white text-[11px] px-2.5 py-1 rounded-full border border-emerald-600 shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-200" />
              <span className="font-bold">Admin: {adminUser || 'Active'}</span>
              <button
                onClick={logoutAdmin}
                className="ml-1 text-emerald-200 hover:text-white flex items-center"
                title="Log out of Admin mode"
              >
                <LogOut className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsAdminAuthModalOpen(true)}
              className="flex items-center gap-1 text-[11px] font-bold bg-white text-emerald-950 hover:bg-emerald-50 px-3 py-1 rounded-full border border-emerald-300 shadow-2xs transition-all"
              title="Admin Login for Config & Editing"
            >
              <Lock className="w-3 h-3 text-emerald-700" />
              <span>Admin Sign In</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Header Branding & Actions */}
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
        {/* Emblem & Branding */}
        <div
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3.5 cursor-pointer group select-none"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-green-900 text-white p-0.5 shadow-md flex items-center justify-center border border-emerald-500/30 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-emerald-950 rounded-[10px] flex items-center justify-center">
              <Sprout className="w-6 h-6 text-emerald-400 group-hover:text-emerald-300 transition-colors" />
            </div>
          </div>

          <div>
            <h1 className="text-lg md:text-xl font-extrabold tracking-tight text-emerald-950 uppercase leading-tight flex items-center gap-2">
              <span>Oromia Agricultural Research Institute</span>
              <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 bg-emerald-100 text-emerald-900 rounded-md border border-emerald-300 font-sans font-extrabold hidden sm:inline-block">
                IQQO
              </span>
            </h1>
            <p className="text-xs text-emerald-700 font-sans font-medium italic">
              Insiititiyuutii Qorannoo Qonna Oromiyaa
            </p>
          </div>
        </div>

        {/* Global Search & AI Button */}
        <div className="flex items-center gap-2.5 flex-1 max-w-md ml-auto">
          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-emerald-600" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'en'
                  ? 'Search directorates, centers, crops, projects...'
                  : 'Barbaadi qajeelchota, wiirtulee, biqiltuu...'
              }
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-emerald-50/50 text-slate-900 placeholder-slate-400 border border-emerald-200 focus:outline-none focus:border-emerald-600 focus:bg-white transition-all font-sans font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2 text-xs text-slate-400 hover:text-slate-700 font-bold"
              >
                ×
              </button>
            )}
          </div>

          {/* AI Assistant Button */}
          <button
            onClick={() => setIsAiModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-800 hover:bg-emerald-900 text-white font-sans font-bold text-xs tracking-wide transition-all shadow-sm shrink-0 border border-emerald-700"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
            <span className="hidden sm:inline">AI Research Officer</span>
          </button>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="bg-emerald-50/70 border-t border-emerald-200/80 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 overflow-x-auto py-1.5 scrollbar-none text-xs font-sans">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-3.5 py-1.5 rounded-lg font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'home'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-emerald-950 hover:bg-emerald-100/80'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{language === 'en' ? 'Overview' : 'Fuula Duraa'}</span>
          </button>

          <button
            onClick={() => setActiveTab('directorates')}
            className={`px-3.5 py-1.5 rounded-lg font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'directorates'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-emerald-950 hover:bg-emerald-100/80'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>10 Directorates</span>
          </button>

          <button
            onClick={() => setActiveTab('centers')}
            className={`px-3.5 py-1.5 rounded-lg font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'centers'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-emerald-950 hover:bg-emerald-100/80'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>19 Centers & HQ</span>
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            className={`px-3.5 py-1.5 rounded-lg font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'projects'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-emerald-950 hover:bg-emerald-100/80'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Research Projects</span>
          </button>

          <button
            onClick={() => setActiveTab('technologies')}
            className={`px-3.5 py-1.5 rounded-lg font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'technologies'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-emerald-950 hover:bg-emerald-100/80'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Technologies Released</span>
          </button>

          <button
            onClick={() => setActiveTab('announcements')}
            className={`px-3.5 py-1.5 rounded-lg font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'announcements'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-emerald-950 hover:bg-emerald-100/80'
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Field Advisories</span>
          </button>

          <button
            onClick={() => setActiveTab('simulator')}
            className={`px-3.5 py-1.5 rounded-lg font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ml-auto border ${
              activeTab === 'simulator'
                ? 'bg-emerald-900 text-white border-emerald-950 shadow-sm'
                : 'bg-emerald-100/80 text-emerald-900 border-emerald-300 hover:bg-emerald-800 hover:text-white'
            }`}
          >
            <Table className="w-3.5 h-3.5" />
            <span>Live Sheet Simulator</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

