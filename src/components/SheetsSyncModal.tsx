import React, { useState } from 'react';
import { useOari } from '../context/OariContext';
import {
  FileSpreadsheet,
  X,
  RefreshCw,
  Copy,
  Check,
  Download,
  AlertTriangle,
  Link,
  CheckCircle2,
  Clock,
  Key,
  Database,
  Lock,
  ShieldCheck,
  LogIn
} from 'lucide-react';
import { generateSampleCSV, extractSpreadsheetId } from '../services/sheetsSync';

export const SheetsSyncModal: React.FC = () => {
  const {
    isSyncModalOpen,
    setIsSyncModalOpen,
    syncConfig,
    updateSyncConfig,
    syncStatus,
    lastSyncedAt,
    syncLogs,
    triggerSync,
    userAccessToken,
    setUserAccessToken,
    isAdminLoggedIn,
    requireAdmin,
    setIsAdminAuthModalOpen
  } = useOari();

  const [inputUrl, setInputUrl] = useState(syncConfig.sheetUrl || syncConfig.spreadsheetId);
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'config' | 'template' | 'logs'>('config');

  if (!isSyncModalOpen) return null;

  const handleSaveConfig = () => {
    requireAdmin(() => {
      const cleanId = extractSpreadsheetId(inputUrl);
      updateSyncConfig({
        spreadsheetId: cleanId,
        sheetUrl: inputUrl,
        mode: cleanId.length > 5 ? 'public-csv' : 'demo-simulator'
      });
      triggerSync();
    }, 'Updating Google Sheets connection settings requires Admin authentication.');
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const downloadCSV = (text: string, filename: string) => {
    const blob = new Blob([text], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-xl max-w-3xl w-full shadow-lg border border-[#E0DBC7] overflow-hidden flex flex-col max-h-[90vh] font-sans">
        {/* Modal Header */}
        <div className="bg-[#3A4028] text-white p-5 flex items-center justify-between border-b border-[#5A5A40]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FAF9F5]/20 border border-[#FAF9F5]/30 flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5 text-[#E0DBC7]" />
            </div>
            <div>
              <h2 className="text-lg font-light italic text-white flex items-center gap-2 font-serif-theme">
                Google Sheets Real-time Content Synchronizer
              </h2>
              <p className="text-xs text-[#E0DBC7]">
                Oromia Agricultural Research Institute (IQQO) Live Data Pipeline
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsSyncModalOpen(false)}
            className="p-1.5 rounded-lg text-[#E0DBC7] hover:text-white hover:bg-[#5A5A40] transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="bg-[#FAF9F5] border-b border-[#E0DBC7] px-5 flex items-center gap-4 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('config')}
            className={`py-3 border-b-2 flex items-center gap-1.5 transition-all ${
              activeTab === 'config'
                ? 'border-[#3A4028] text-[#3A4028] font-bold'
                : 'border-transparent text-[#8A846B] hover:text-[#2D3319]'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Connection & Frequency</span>
          </button>

          <button
            onClick={() => setActiveTab('template')}
            className={`py-3 border-b-2 flex items-center gap-1.5 transition-all ${
              activeTab === 'template'
                ? 'border-[#3A4028] text-[#3A4028] font-bold'
                : 'border-transparent text-[#8A846B] hover:text-[#2D3319]'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Sheet Schema Templates</span>
          </button>

          <button
            onClick={() => setActiveTab('logs')}
            className={`py-3 border-b-2 flex items-center gap-1.5 transition-all ${
              activeTab === 'logs'
                ? 'border-[#3A4028] text-[#3A4028] font-bold'
                : 'border-transparent text-[#8A846B] hover:text-[#2D3319]'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Live Sync Activity Logs ({syncLogs.length})</span>
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-[#2D3319] text-sm">
          {activeTab === 'config' && (
            <div className="space-y-5">
              {/* Admin Access Mode Notice */}
              <div className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 text-xs font-sans ${
                isAdminLoggedIn
                  ? 'bg-[#FAF9F5] border-[#527941]/40 text-[#3A4028]'
                  : 'bg-[#FAF9F5] border-[#E0DBC7] text-[#5A5A40]'
              }`}>
                <div className="flex items-center gap-2">
                  {isAdminLoggedIn ? (
                    <ShieldCheck className="w-4 h-4 text-[#527941] shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 text-[#8A846B] shrink-0" />
                  )}
                  <div>
                    <span className="font-bold">
                      {isAdminLoggedIn ? 'Admin Access Mode Active' : 'Public Viewer Access'}
                    </span>
                    <span className="text-[#8A846B] ml-2">
                      {isAdminLoggedIn
                        ? 'Full editing and sync configuration permissions unlocked.'
                        : 'Updates & contents are visible to all users. Editing parameters requires admin login.'}
                    </span>
                  </div>
                </div>

                {!isAdminLoggedIn && (
                  <button
                    onClick={() => setIsAdminAuthModalOpen(true)}
                    className="px-3 py-1 bg-[#5A5A40] hover:bg-[#3A4028] text-white font-bold rounded-full transition-all text-[11px] shrink-0 flex items-center gap-1"
                  >
                    <LogIn className="w-3 h-3" />
                    <span>Admin Login</span>
                  </button>
                )}
              </div>

              {/* Status Banner */}
              <div
                className={`p-4 rounded-xl border flex items-start gap-3 ${
                  syncStatus === 'connected'
                    ? 'bg-[#FAF9F5] border-[#E0DBC7] text-[#3A4028]'
                    : syncStatus === 'syncing'
                    ? 'bg-[#E8E6D9] border-[#D4D1C0] text-[#3A4028]'
                    : 'bg-[#FAF9F5] border-[#E0DBC7] text-[#5A5A40]'
                }`}
              >
                <CheckCircle2
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    syncStatus === 'connected'
                      ? 'text-[#527941]'
                      : syncStatus === 'syncing'
                      ? 'text-[#5A5A40] animate-spin'
                      : 'text-[#8A846B]'
                  }`}
                />
                <div className="flex-1">
                  <div className="font-semibold text-sm flex items-center justify-between font-serif-theme">
                    <span>
                      {syncStatus === 'connected'
                        ? 'Google Sheet Sync Engine Active'
                        : syncStatus === 'syncing'
                        ? 'Fetching Live Rows from Google Sheet...'
                        : 'Sheet Connection Warning'}
                    </span>
                    <span className="text-xs font-mono text-[#8A846B]">
                      Last Synced: {lastSyncedAt || 'Just now'}
                    </span>
                  </div>
                  <p className="text-xs mt-1 text-[#8A846B]">
                    Content edited in your Google Sheet automatically updates this application in real-time without needing to recompile or republish.
                  </p>
                </div>
              </div>

              {/* Spreadsheet URL / ID Input */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#3A4028] uppercase tracking-wider">
                  Google Sheet URL or Spreadsheet ID
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Link className="w-4 h-4 absolute left-3 top-3 text-[#8A846B]" />
                    <input
                      type="text"
                      value={inputUrl}
                      onChange={(e) => setInputUrl(e.target.value)}
                      placeholder="https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit"
                      className="w-full pl-9 pr-3 py-2 text-xs border border-[#E0DBC7] rounded-lg focus:ring-2 focus:ring-[#5A5A40] focus:outline-none font-mono bg-[#FAF9F5]"
                    />
                  </div>
                  <button
                    onClick={handleSaveConfig}
                    className="px-4 py-2 bg-[#5A5A40] hover:bg-[#3A4028] text-white font-semibold text-xs rounded-full transition-all shadow-2xs flex items-center gap-1.5 shrink-0"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Connect & Sync</span>
                  </button>
                </div>
                <p className="text-[11px] text-[#8A846B]">
                  Ensure your Google Sheet share setting is set to <strong className="text-[#3A4028] font-semibold">"Anyone with the link can view"</strong> or use Google OAuth login below for organization-restricted sheets.
                </p>
              </div>

              {/* Sync Interval & Auto Sync Toggle */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-[#FAF9F5] rounded-xl border border-[#E0DBC7]">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#3A4028] block">
                    Auto-Poll Frequency
                  </label>
                  <select
                    value={syncConfig.syncIntervalSeconds}
                    onChange={(e) =>
                      updateSyncConfig({ syncIntervalSeconds: Number(e.target.value) })
                    }
                    className="w-full text-xs p-2 bg-white border border-[#E0DBC7] rounded-lg focus:ring-[#5A5A40] focus:outline-none"
                  >
                    <option value={5}>Every 5 Seconds (High Frequency)</option>
                    <option value={15}>Every 15 Seconds (Recommended)</option>
                    <option value={30}>Every 30 Seconds</option>
                    <option value={60}>Every 1 Minute</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#3A4028] block">
                    Real-time Auto-Sync Status
                  </label>
                  <button
                    onClick={() =>
                      updateSyncConfig({ autoSyncEnabled: !syncConfig.autoSyncEnabled })
                    }
                    className={`w-full text-xs font-semibold p-2 rounded-lg border transition-all flex items-center justify-between ${
                      syncConfig.autoSyncEnabled
                        ? 'bg-[#E8E6D9] text-[#3A4028] border-[#D4D1C0]'
                        : 'bg-white text-[#8A846B] border-[#E0DBC7]'
                    }`}
                  >
                    <span>{syncConfig.autoSyncEnabled ? 'Auto-Sync Active' : 'Auto-Sync Paused'}</span>
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        syncConfig.autoSyncEnabled ? 'bg-[#527941] animate-pulse' : 'bg-[#8A846B]'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* OAuth token optional authorization indicator */}
              <div className="p-4 bg-[#FAF9F5] border border-[#E0DBC7] rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Key className="w-4 h-4 text-[#527941]" />
                    <span className="text-xs font-bold text-[#3A4028]">
                      Google Workspace OAuth Authorization Status
                    </span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#E8E6D9] text-[#3A4028] font-semibold border border-[#D4D1C0]">
                    OAuth Configured
                  </span>
                </div>
                <p className="text-xs text-[#8A846B]">
                  Google Workspace OAuth scope <code className="bg-[#E8E6D9] px-1 py-0.5 rounded text-[11px] text-[#3A4028]">https://www.googleapis.com/auth/spreadsheets.readonly</code> is granted for OARI Google Sheets synchronization.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'template' && (
            <div className="space-y-5">
              <div className="bg-[#FAF9F5] border border-[#E0DBC7] p-3.5 rounded-xl text-xs text-[#3A4028] flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-[#5A5A40] shrink-0 mt-0.5" />
                <p>
                  To sync data into your portal, create a Google Sheet with tabs corresponding to the names below (e.g., <code className="font-bold font-mono">Announcements</code>, <code className="font-bold font-mono">Research_Projects</code>, <code className="font-bold font-mono">Technologies</code>) and include the matching CSV column headers in Row 1.
                </p>
              </div>

              {/* Template Tab 1: Announcements */}
              <div className="border border-[#E0DBC7] rounded-xl overflow-hidden bg-[#FAF9F5]">
                <div className="p-3 bg-[#E8E6D9] border-b border-[#D4D1C0] flex items-center justify-between">
                  <span className="font-bold text-xs text-[#3A4028] flex items-center gap-1.5">
                    <FileSpreadsheet className="w-4 h-4 text-[#527941]" />
                    Tab Name: <code className="bg-white px-2 py-0.5 rounded border border-[#E0DBC7] text-[#3A4028] font-mono">Announcements</code>
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => copyToClipboard(generateSampleCSV('announcements'), 'announcements')}
                      className="px-2.5 py-1 bg-white hover:bg-[#FAF9F5] border border-[#E0DBC7] text-[#2D3319] text-[11px] rounded font-medium flex items-center gap-1"
                    >
                      {copiedType === 'announcements' ? (
                        <>
                          <Check className="w-3 h-3 text-[#527941]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy Header CSV</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => downloadCSV(generateSampleCSV('announcements'), 'OARI_Announcements_Template.csv')}
                      className="px-2.5 py-1 bg-[#5A5A40] hover:bg-[#3A4028] text-white text-[11px] rounded font-medium flex items-center gap-1"
                    >
                      <Download className="w-3 h-3" />
                      <span>Download CSV</span>
                    </button>
                  </div>
                </div>
                <pre className="p-3 text-[11px] font-mono text-[#2D3319] bg-white overflow-x-auto">
                  {generateSampleCSV('announcements')}
                </pre>
              </div>

              {/* Template Tab 2: Projects */}
              <div className="border border-[#E0DBC7] rounded-xl overflow-hidden bg-[#FAF9F5]">
                <div className="p-3 bg-[#E8E6D9] border-b border-[#D4D1C0] flex items-center justify-between">
                  <span className="font-bold text-xs text-[#3A4028] flex items-center gap-1.5">
                    <FileSpreadsheet className="w-4 h-4 text-[#527941]" />
                    Tab Name: <code className="bg-white px-2 py-0.5 rounded border border-[#E0DBC7] text-[#3A4028] font-mono">Research_Projects</code>
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => copyToClipboard(generateSampleCSV('projects'), 'projects')}
                      className="px-2.5 py-1 bg-white hover:bg-[#FAF9F5] border border-[#E0DBC7] text-[#2D3319] text-[11px] rounded font-medium flex items-center gap-1"
                    >
                      {copiedType === 'projects' ? (
                        <>
                          <Check className="w-3 h-3 text-[#527941]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy Header CSV</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => downloadCSV(generateSampleCSV('projects'), 'OARI_Projects_Template.csv')}
                      className="px-2.5 py-1 bg-[#5A5A40] hover:bg-[#3A4028] text-white text-[11px] rounded font-medium flex items-center gap-1"
                    >
                      <Download className="w-3 h-3" />
                      <span>Download CSV</span>
                    </button>
                  </div>
                </div>
                <pre className="p-3 text-[11px] font-mono text-[#2D3319] bg-white overflow-x-auto">
                  {generateSampleCSV('projects')}
                </pre>
              </div>

              {/* Template Tab 3: Technologies */}
              <div className="border border-[#E0DBC7] rounded-xl overflow-hidden bg-[#FAF9F5]">
                <div className="p-3 bg-[#E8E6D9] border-b border-[#D4D1C0] flex items-center justify-between">
                  <span className="font-bold text-xs text-[#3A4028] flex items-center gap-1.5">
                    <FileSpreadsheet className="w-4 h-4 text-[#527941]" />
                    Tab Name: <code className="bg-white px-2 py-0.5 rounded border border-[#E0DBC7] text-[#3A4028] font-mono">Technologies</code>
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => copyToClipboard(generateSampleCSV('technologies'), 'technologies')}
                      className="px-2.5 py-1 bg-white hover:bg-[#FAF9F5] border border-[#E0DBC7] text-[#2D3319] text-[11px] rounded font-medium flex items-center gap-1"
                    >
                      {copiedType === 'technologies' ? (
                        <>
                          <Check className="w-3 h-3 text-[#527941]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy Header CSV</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => downloadCSV(generateSampleCSV('technologies'), 'OARI_Technologies_Template.csv')}
                      className="px-2.5 py-1 bg-[#5A5A40] hover:bg-[#3A4028] text-white text-[11px] rounded font-medium flex items-center gap-1"
                    >
                      <Download className="w-3 h-3" />
                      <span>Download CSV</span>
                    </button>
                  </div>
                </div>
                <pre className="p-3 text-[11px] font-mono text-[#2D3319] bg-white overflow-x-auto">
                  {generateSampleCSV('technologies')}
                </pre>
              </div>
            </div>
          )}

          {activeTab === 'logs' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#8A846B] mb-2">
                <span>Recent Real-time Sync Event Trail</span>
                <button
                  onClick={triggerSync}
                  className="text-[#3A4028] font-semibold hover:underline flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Force Re-sync</span>
                </button>
              </div>

              <div className="border border-[#E0DBC7] rounded-xl overflow-hidden divide-y divide-[#E0DBC7] bg-white font-mono text-xs max-h-80 overflow-y-auto">
                {syncLogs.length === 0 ? (
                  <p className="p-4 text-[#8A846B] text-center">No sync events logged yet.</p>
                ) : (
                  syncLogs.map((log) => (
                    <div key={log.id} className="p-3 flex items-start gap-3 hover:bg-[#FAF9F5]">
                      <span className="text-[10px] text-[#8A846B] shrink-0 mt-0.5">
                        {log.timestamp}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded shrink-0 uppercase tracking-wider ${
                          log.type === 'success'
                            ? 'bg-[#E8E6D9] text-[#3A4028]'
                            : log.type === 'error'
                            ? 'bg-[#FAF9F5] text-[#5A5A40]'
                            : 'bg-[#FAF9F5] text-[#2D3319]'
                        }`}
                      >
                        {log.type}
                      </span>
                      <span className="text-[#2D3319] flex-1 leading-snug">{log.message}</span>
                      {log.recordsUpdated > 0 && (
                        <span className="text-[10px] bg-[#E8E6D9] text-[#3A4028] px-2 py-0.5 rounded border border-[#D4D1C0] font-bold shrink-0">
                          +{log.recordsUpdated} rows
                        </span>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#FAF9F5] border-t border-[#E0DBC7] flex items-center justify-between text-xs font-sans">
          <span className="text-[#8A846B] text-[11px]">
            Oromia Agricultural Research Institute (Insiititiyuutii Qorannoo Qonna Oromiyaa)
          </span>
          <button
            onClick={() => setIsSyncModalOpen(false)}
            className="px-4 py-2 bg-[#3A4028] hover:bg-[#5A5A40] text-white font-semibold rounded-full transition-all"
          >
            Close Settings
          </button>
        </div>
      </div>
    </div>
  );
};

