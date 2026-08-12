import React, { useState } from 'react';
import { useOari } from '../context/OariContext';
import {
  Table,
  Plus,
  Trash2,
  RefreshCw,
  Sparkles,
  FileSpreadsheet,
  Check,
  AlertCircle,
  Lock,
  ShieldCheck,
  LogIn
} from 'lucide-react';

export const LiveSheetSimulator: React.FC = () => {
  const {
    announcements,
    projects,
    technologies,
    directorates,
    centers,
    addCustomRow,
    deleteRow,
    triggerSync,
    language,
    isAdminLoggedIn,
    requireAdmin,
    setIsAdminAuthModalOpen
  } = useOari();

  const [simTab, setSimTab] = useState<'announcements' | 'projects' | 'technologies' | 'directorates' | 'centers'>('announcements');

  // Form State for adding new rows
  const [annForm, setAnnForm] = useState({
    title: '',
    titleOromo: '',
    category: 'Research Breakthrough',
    sourceLocation: 'Sinana Agricultural Research Center',
    content: '',
    isUrgent: false
  });

  const [projForm, setProjForm] = useState({
    title: '',
    directorateName: 'Crop Research Directorate',
    centerName: 'Bako Agricultural Research Center',
    leadScientist: '',
    status: 'Field Testing',
    commodities: 'Maize, Lime',
    impactSummary: '',
    budgetETB: '4,200,000'
  });

  const [techForm, setTechForm] = useState({
    name: '',
    category: 'Crop Variety',
    releasingCenter: 'Sinana Agricultural Research Center',
    targetAgroEcology: 'Highland Cool Humid',
    yieldPotential: '6.5 t/ha',
    description: ''
  });

  const [centerForm, setCenterForm] = useState({
    name: '',
    nameOromo: '',
    type: 'Research Center' as 'HQ' | 'Research Center' | 'Soil Center' | 'Engineering Center',
    zone: 'Bale Zone',
    location: 'Robe',
    establishedYear: '2024',
    mandate: '',
    directorName: '',
    contactEmail: '',
    contactPhone: '+251 11 000 0000',
    activeProjects: '8',
    staffCount: '40',
    featuredCommodities: 'Wheat, Barley, Faba Bean'
  });

  const [dirForm, setDirForm] = useState({
    name: '',
    nameOromo: '',
    head: '',
    email: '',
    researchFocus: 'Cereals, Agronomy',
    activeProjectsCount: '6',
    technologiesReleasedCount: '10',
    description: ''
  });

  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annForm.title) return;
    requireAdmin(() => {
      addCustomRow('announcements', annForm);
      setAnnForm({
        title: '',
        titleOromo: '',
        category: 'Research Breakthrough',
        sourceLocation: 'Sinana Agricultural Research Center',
        content: '',
        isUrgent: false
      });
      showSuccess('Pushed new row to live Announcements!');
    }, 'Adding rows to Google Sheet dataset requires Admin authentication.');
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projForm.title) return;
    requireAdmin(() => {
      addCustomRow('projects', projForm);
      setProjForm({
        title: '',
        directorateName: 'Crop Research Directorate',
        centerName: 'Bako Agricultural Research Center',
        leadScientist: '',
        status: 'Field Testing',
        commodities: 'Maize, Lime',
        impactSummary: '',
        budgetETB: '4,200,000'
      });
      showSuccess('Pushed new row to live Research Projects!');
    }, 'Adding rows to Google Sheet dataset requires Admin authentication.');
  };

  const handleAddTech = (e: React.FormEvent) => {
    e.preventDefault();
    if (!techForm.name) return;
    requireAdmin(() => {
      addCustomRow('technologies', techForm);
      setTechForm({
        name: '',
        category: 'Crop Variety',
        releasingCenter: 'Sinana Agricultural Research Center',
        targetAgroEcology: 'Highland Cool Humid',
        yieldPotential: '6.5 t/ha',
        description: ''
      });
      showSuccess('Pushed new row to live Released Technologies!');
    }, 'Adding rows to Google Sheet dataset requires Admin authentication.');
  };

  const handleAddCenter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!centerForm.name) return;
    requireAdmin(() => {
      addCustomRow('centers', centerForm);
      setCenterForm({
        name: '',
        nameOromo: '',
        type: 'Research Center',
        zone: 'Bale Zone',
        location: 'Robe',
        establishedYear: '2024',
        mandate: '',
        directorName: '',
        contactEmail: '',
        contactPhone: '+251 11 000 0000',
        activeProjects: '8',
        staffCount: '40',
        featuredCommodities: 'Wheat, Barley, Faba Bean'
      });
      showSuccess('Pushed new row to live Research Centers dataset!');
    }, 'Adding Research Centers requires Admin authentication.');
  };

  const handleAddDirectorate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dirForm.name) return;
    requireAdmin(() => {
      addCustomRow('directorates', dirForm);
      setDirForm({
        name: '',
        nameOromo: '',
        head: '',
        email: '',
        researchFocus: 'Cereals, Agronomy',
        activeProjectsCount: '6',
        technologiesReleasedCount: '10',
        description: ''
      });
      showSuccess('Pushed new row to live Directorates dataset!');
    }, 'Adding Directorates requires Admin authentication.');
  };

  const handleDeleteRow = (type: 'announcements' | 'projects' | 'technologies' | 'directorates' | 'centers', id: string) => {
    requireAdmin(() => {
      deleteRow(type, id);
    }, 'Deleting rows from live portal view requires Admin authentication.');
  };

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  return (
    <section className="py-8 px-4 max-w-7xl mx-auto space-y-6">
      {/* Banner */}
      <div className="bg-[#5A5A40] text-white p-6 rounded-2xl shadow-sm border border-[#3A4028] space-y-3 font-sans">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#E0DBC7] font-bold text-xs uppercase tracking-widest mb-1">
              <FileSpreadsheet className="w-4 h-4 text-[#E0DBC7]" />
              <span>Google Sheets Real-Time Re-rendering Sandbox</span>
            </div>
            <h2 className="text-2xl font-light italic text-white tracking-tight font-serif-theme">
              Interactive Sheet Row Simulator
            </h2>
            <p className="text-xs md:text-sm text-[#D4D1C0] font-medium max-w-2xl mt-1">
              Test immediate reactivity: Add or delete rows in this spreadsheet interface to watch the Oromia Agricultural Research Institute portal dynamically update in real-time without re-publishing!
            </p>
          </div>

          <button
            onClick={triggerSync}
            className="px-4 py-2 bg-[#FAF9F5] text-[#3A4028] font-bold text-xs rounded-full hover:bg-[#E8E6D9] transition-all shadow-2xs flex items-center gap-2 shrink-0 border border-[#D4D1C0]"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#527941]" />
            <span>Force Re-sync Loop</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E0DBC7] pb-2 text-xs font-sans font-bold">
        <button
          onClick={() => setSimTab('announcements')}
          className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 ${
            simTab === 'announcements'
              ? 'bg-[#5A5A40] text-white shadow-2xs'
              : 'bg-[#FAF9F5] text-[#2D3319] hover:bg-[#E8E6D9]'
          }`}
        >
          <Table className="w-4 h-4" />
          <span>Announcements ({announcements.length})</span>
        </button>

        <button
          onClick={() => setSimTab('projects')}
          className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 ${
            simTab === 'projects'
              ? 'bg-[#5A5A40] text-white shadow-2xs'
              : 'bg-[#FAF9F5] text-[#2D3319] hover:bg-[#E8E6D9]'
          }`}
        >
          <Table className="w-4 h-4" />
          <span>Projects ({projects.length})</span>
        </button>

        <button
          onClick={() => setSimTab('technologies')}
          className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 ${
            simTab === 'technologies'
              ? 'bg-[#5A5A40] text-white shadow-2xs'
              : 'bg-[#FAF9F5] text-[#2D3319] hover:bg-[#E8E6D9]'
          }`}
        >
          <Table className="w-4 h-4" />
          <span>Technologies ({technologies.length})</span>
        </button>

        <button
          onClick={() => setSimTab('centers')}
          className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 ${
            simTab === 'centers'
              ? 'bg-[#5A5A40] text-white shadow-2xs'
              : 'bg-[#FAF9F5] text-[#2D3319] hover:bg-[#E8E6D9]'
          }`}
        >
          <Table className="w-4 h-4" />
          <span>Research Centers ({centers.length})</span>
        </button>

        <button
          onClick={() => setSimTab('directorates')}
          className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 ${
            simTab === 'directorates'
              ? 'bg-[#5A5A40] text-white shadow-2xs'
              : 'bg-[#FAF9F5] text-[#2D3319] hover:bg-[#E8E6D9]'
          }`}
        >
          <Table className="w-4 h-4" />
          <span>Directorates ({directorates.length})</span>
        </button>
      </div>

      {successMsg && (
        <div className="bg-[#E8E6D9] border border-[#D4D1C0] text-[#3A4028] p-3 rounded-xl text-xs font-sans font-semibold flex items-center gap-2">
          <Check className="w-4 h-4 text-[#527941] shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Add Row Form & Table View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start font-sans">
        {/* Left Form: Add Row to Sheet */}
        <div className="lg:col-span-4 bg-white p-5 rounded-xl border border-[#E0DBC7] shadow-2xs space-y-4 text-xs">
          <div className="flex items-center gap-2 font-bold text-[#3A4028] border-b border-[#E0DBC7] pb-2 text-sm font-serif-theme">
            <Plus className="w-4 h-4 text-[#527941]" />
            <span>Simulate Adding Row to Google Sheet</span>
          </div>

          {simTab === 'announcements' && (
            <form onSubmit={handleAddAnnouncement} className="space-y-3">
              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Title (English)</label>
                <input
                  type="text"
                  required
                  value={annForm.title}
                  onChange={(e) => setAnnForm({ ...annForm, title: e.target.value })}
                  placeholder="e.g. Bako ARC Cold Storage Advisory"
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg focus:ring-[#5A5A40] text-xs bg-[#FAF9F5]"
                />
              </div>
              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Title (Afaan Oromoo)</label>
                <input
                  type="text"
                  value={annForm.titleOromo}
                  onChange={(e) => setAnnForm({ ...annForm, titleOromo: e.target.value })}
                  placeholder="Akeekkachiisa Haarawaa"
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg focus:ring-[#5A5A40] text-xs bg-[#FAF9F5]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Category</label>
                  <select
                    value={annForm.category}
                    onChange={(e) => setAnnForm({ ...annForm, category: e.target.value })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                  >
                    <option value="Research Breakthrough">Research Breakthrough</option>
                    <option value="Technology Release">Technology Release</option>
                    <option value="Field Day">Field Day</option>
                    <option value="Institutional Update">Institutional Update</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Source Location</label>
                  <input
                    type="text"
                    value={annForm.sourceLocation}
                    onChange={(e) => setAnnForm({ ...annForm, sourceLocation: e.target.value })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Content Text</label>
                <textarea
                  rows={2}
                  value={annForm.content}
                  onChange={(e) => setAnnForm({ ...annForm, content: e.target.value })}
                  placeholder="Detailed update to push live..."
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="urgentChk"
                  checked={annForm.isUrgent}
                  onChange={(e) => setAnnForm({ ...annForm, isUrgent: e.target.checked })}
                />
                <label htmlFor="urgentChk" className="font-semibold text-[#5A5A40]">
                  Mark as Urgent Priority Alert
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#5A5A40] hover:bg-[#3A4028] text-white font-bold text-xs rounded-full transition-all shadow-2xs flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Push Row to Live Portal</span>
              </button>
            </form>
          )}

          {simTab === 'projects' && (
            <form onSubmit={handleAddProject} className="space-y-3">
              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Trial Title</label>
                <input
                  type="text"
                  required
                  value={projForm.title}
                  onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
                  placeholder="e.g. Coffee Berry Disease Control Trial"
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Directorate</label>
                  <input
                    type="text"
                    value={projForm.directorateName}
                    onChange={(e) => setProjForm({ ...projForm, directorateName: e.target.value })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Center</label>
                  <input
                    type="text"
                    value={projForm.centerName}
                    onChange={(e) => setProjForm({ ...projForm, centerName: e.target.value })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Lead Scientist</label>
                <input
                  type="text"
                  value={projForm.leadScientist}
                  onChange={(e) => setProjForm({ ...projForm, leadScientist: e.target.value })}
                  placeholder="Dr. Scientist Name"
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                />
              </div>
              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Impact Summary</label>
                <textarea
                  rows={2}
                  value={projForm.impactSummary}
                  onChange={(e) => setProjForm({ ...projForm, impactSummary: e.target.value })}
                  placeholder="Expected yield increase or regional benefit..."
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#5A5A40] hover:bg-[#3A4028] text-white font-bold text-xs rounded-full transition-all shadow-2xs flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Push Row to Live Portal</span>
              </button>
            </form>
          )}

          {simTab === 'technologies' && (
            <form onSubmit={handleAddTech} className="space-y-3">
              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Technology Name</label>
                <input
                  type="text"
                  required
                  value={techForm.name}
                  onChange={(e) => setTechForm({ ...techForm, name: e.target.value })}
                  placeholder="e.g. Sinana Durum Wheat Variety"
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Category</label>
                  <select
                    value={techForm.category}
                    onChange={(e) => setTechForm({ ...techForm, category: e.target.value })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                  >
                    <option value="Crop Variety">Crop Variety</option>
                    <option value="Livestock Breed">Livestock Breed</option>
                    <option value="Farm Machinery">Farm Machinery</option>
                    <option value="Soil Management">Soil Management</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Yield Potential</label>
                  <input
                    type="text"
                    value={techForm.yieldPotential}
                    onChange={(e) => setTechForm({ ...techForm, yieldPotential: e.target.value })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Releasing Center</label>
                <input
                  type="text"
                  value={techForm.releasingCenter}
                  onChange={(e) => setTechForm({ ...techForm, releasingCenter: e.target.value })}
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#5A5A40] hover:bg-[#3A4028] text-white font-bold text-xs rounded-full transition-all shadow-2xs flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Push Row to Live Portal</span>
              </button>
            </form>
          )}

          {simTab === 'centers' && (
            <form onSubmit={handleAddCenter} className="space-y-3">
              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Center Name (English)</label>
                <input
                  type="text"
                  required
                  value={centerForm.name}
                  onChange={(e) => setCenterForm({ ...centerForm, name: e.target.value })}
                  placeholder="e.g. Asella Agricultural Research Center"
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                />
              </div>
              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Name (Afaan Oromoo)</label>
                <input
                  type="text"
                  value={centerForm.nameOromo}
                  onChange={(e) => setCenterForm({ ...centerForm, nameOromo: e.target.value })}
                  placeholder="Wiirtuu Qorannoo Asallaa"
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Center Type</label>
                  <select
                    value={centerForm.type}
                    onChange={(e) => setCenterForm({ ...centerForm, type: e.target.value as any })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                  >
                    <option value="Research Center">Research Center</option>
                    <option value="Soil Center">Soil Center</option>
                    <option value="Engineering Center">Engineering Center</option>
                    <option value="HQ">HQ</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Zone</label>
                  <input
                    type="text"
                    value={centerForm.zone}
                    onChange={(e) => setCenterForm({ ...centerForm, zone: e.target.value })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Director Name</label>
                  <input
                    type="text"
                    value={centerForm.directorName}
                    onChange={(e) => setCenterForm({ ...centerForm, directorName: e.target.value })}
                    placeholder="Dr. Center Director"
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Phone</label>
                  <input
                    type="text"
                    value={centerForm.contactPhone}
                    onChange={(e) => setCenterForm({ ...centerForm, contactPhone: e.target.value })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Mandate & Focus</label>
                <textarea
                  rows={2}
                  value={centerForm.mandate}
                  onChange={(e) => setCenterForm({ ...centerForm, mandate: e.target.value })}
                  placeholder="Highland wheat, barley, and pulse crop research..."
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#5A5A40] hover:bg-[#3A4028] text-white font-bold text-xs rounded-full transition-all shadow-2xs flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Push Center Row to Portal</span>
              </button>
            </form>
          )}

          {simTab === 'directorates' && (
            <form onSubmit={handleAddDirectorate} className="space-y-3">
              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Directorate Name</label>
                <input
                  type="text"
                  required
                  value={dirForm.name}
                  onChange={(e) => setDirForm({ ...dirForm, name: e.target.value })}
                  placeholder="e.g. Agricultural Economics Directorate"
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                />
              </div>
              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Name (Afaan Oromoo)</label>
                <input
                  type="text"
                  value={dirForm.nameOromo}
                  onChange={(e) => setDirForm({ ...dirForm, nameOromo: e.target.value })}
                  placeholder="Maqaa Afaan Oromoo"
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Director Head</label>
                  <input
                    type="text"
                    value={dirForm.head}
                    onChange={(e) => setDirForm({ ...dirForm, head: e.target.value })}
                    placeholder="Dr. Directorate Lead"
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Contact Email</label>
                  <input
                    type="email"
                    value={dirForm.email}
                    onChange={(e) => setDirForm({ ...dirForm, email: e.target.value })}
                    placeholder="dir@oari.gov.et"
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Description / Mandate</label>
                <textarea
                  rows={2}
                  value={dirForm.description}
                  onChange={(e) => setDirForm({ ...dirForm, description: e.target.value })}
                  placeholder="Core research mandate..."
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg text-xs bg-[#FAF9F5]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#5A5A40] hover:bg-[#3A4028] text-white font-bold text-xs rounded-full transition-all shadow-2xs flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Push Directorate Row to Portal</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Table View */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-[#E0DBC7] overflow-hidden shadow-2xs">
          <div className="p-3 bg-[#FAF9F5] border-b border-[#E0DBC7] flex items-center justify-between text-xs font-mono font-semibold text-[#3A4028]">
            <span>Live Spreadsheet Rows ({simTab})</span>
            <span className="text-[10px] text-[#3A4028] bg-[#E8E6D9] px-2 py-0.5 rounded border border-[#D4D1C0]">
              Synced to React UI State
            </span>
          </div>

          <div className="overflow-x-auto text-xs">
            {simTab === 'announcements' && (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF9F5] border-b border-[#E0DBC7] text-[#8A846B] font-mono text-[11px]">
                    <th className="p-2.5">Row #</th>
                    <th className="p-2.5">Title</th>
                    <th className="p-2.5">Category</th>
                    <th className="p-2.5">Location</th>
                    <th className="p-2.5">Urgent</th>
                    <th className="p-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E0DBC7]">
                  {announcements.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-[#FAF9F5]">
                      <td className="p-2.5 font-mono text-[#8A846B]">{idx + 1}</td>
                      <td className="p-2.5 font-medium text-[#3A4028] max-w-xs truncate">{item.title}</td>
                      <td className="p-2.5">{item.category}</td>
                      <td className="p-2.5 text-[#8A846B]">{item.sourceLocation}</td>
                      <td className="p-2.5">
                        {item.isUrgent ? (
                          <span className="text-[#5A5A40] font-bold text-[10px]">YES</span>
                        ) : (
                          <span className="text-[#8A846B] text-[10px]">NO</span>
                        )}
                      </td>
                      <td className="p-2.5 text-right">
                        <button
                          onClick={() => handleDeleteRow('announcements', item.id)}
                          className="text-[#5A5A40] hover:text-[#3A4028] p-1 rounded hover:bg-[#E8E6D9]"
                          title="Delete Row"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {simTab === 'projects' && (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF9F5] border-b border-[#E0DBC7] text-[#8A846B] font-mono text-[11px]">
                    <th className="p-2.5">Row #</th>
                    <th className="p-2.5">Trial Title</th>
                    <th className="p-2.5">Center</th>
                    <th className="p-2.5">Scientist</th>
                    <th className="p-2.5">Status</th>
                    <th className="p-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E0DBC7]">
                  {projects.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-[#FAF9F5]">
                      <td className="p-2.5 font-mono text-[#8A846B]">{idx + 1}</td>
                      <td className="p-2.5 font-medium text-[#3A4028] max-w-xs truncate">{item.title}</td>
                      <td className="p-2.5">{item.centerName}</td>
                      <td className="p-2.5 text-[#8A846B]">{item.leadScientist}</td>
                      <td className="p-2.5 font-bold text-[#3A4028]">{item.status}</td>
                      <td className="p-2.5 text-right">
                        <button
                          onClick={() => handleDeleteRow('projects', item.id)}
                          className="text-[#5A5A40] hover:text-[#3A4028] p-1 rounded hover:bg-[#E8E6D9]"
                          title="Delete Row"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {simTab === 'technologies' && (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF9F5] border-b border-[#E0DBC7] text-[#8A846B] font-mono text-[11px]">
                    <th className="p-2.5">Row #</th>
                    <th className="p-2.5">Technology Name</th>
                    <th className="p-2.5">Category</th>
                    <th className="p-2.5">Center</th>
                    <th className="p-2.5">Yield Potential</th>
                    <th className="p-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E0DBC7]">
                  {technologies.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-[#FAF9F5]">
                      <td className="p-2.5 font-mono text-[#8A846B]">{idx + 1}</td>
                      <td className="p-2.5 font-medium text-[#3A4028] max-w-xs truncate">{item.name}</td>
                      <td className="p-2.5">{item.category}</td>
                      <td className="p-2.5 text-[#8A846B]">{item.releasingCenter}</td>
                      <td className="p-2.5 font-bold text-[#3A4028]">{item.yieldPotential}</td>
                      <td className="p-2.5 text-right">
                        <button
                          onClick={() => handleDeleteRow('technologies', item.id)}
                          className="text-[#5A5A40] hover:text-[#3A4028] p-1 rounded hover:bg-[#E8E6D9]"
                          title="Delete Row"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {simTab === 'centers' && (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF9F5] border-b border-[#E0DBC7] text-[#8A846B] font-mono text-[11px]">
                    <th className="p-2.5">Row #</th>
                    <th className="p-2.5">Research Center</th>
                    <th className="p-2.5">Zone / Location</th>
                    <th className="p-2.5">Type</th>
                    <th className="p-2.5">Director</th>
                    <th className="p-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E0DBC7]">
                  {centers.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-[#FAF9F5]">
                      <td className="p-2.5 font-mono text-[#8A846B]">{idx + 1}</td>
                      <td className="p-2.5 font-medium text-[#3A4028] max-w-xs truncate">
                        <div>{item.name}</div>
                        <div className="text-[10px] text-[#8A846B]">{item.nameOromo}</div>
                      </td>
                      <td className="p-2.5 text-[#8A846B]">{item.zone}</td>
                      <td className="p-2.5 font-semibold text-[#5A5A40]">{item.type}</td>
                      <td className="p-2.5 text-[#3A4028]">{item.directorName}</td>
                      <td className="p-2.5 text-right">
                        <button
                          onClick={() => handleDeleteRow('centers', item.id)}
                          className="text-[#5A5A40] hover:text-[#3A4028] p-1 rounded hover:bg-[#E8E6D9]"
                          title="Delete Row"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {simTab === 'directorates' && (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF9F5] border-b border-[#E0DBC7] text-[#8A846B] font-mono text-[11px]">
                    <th className="p-2.5">Row #</th>
                    <th className="p-2.5">Directorate</th>
                    <th className="p-2.5">Director Head</th>
                    <th className="p-2.5">Contact Email</th>
                    <th className="p-2.5">Projects</th>
                    <th className="p-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E0DBC7]">
                  {directorates.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-[#FAF9F5]">
                      <td className="p-2.5 font-mono text-[#8A846B]">{idx + 1}</td>
                      <td className="p-2.5 font-medium text-[#3A4028] max-w-xs truncate">
                        <div>{item.name}</div>
                        <div className="text-[10px] text-[#8A846B]">{item.nameOromo}</div>
                      </td>
                      <td className="p-2.5 text-[#3A4028]">{item.head}</td>
                      <td className="p-2.5 text-[#8A846B]">{item.email}</td>
                      <td className="p-2.5 font-bold text-[#5A5A40]">{item.activeProjectsCount}</td>
                      <td className="p-2.5 text-right">
                        <button
                          onClick={() => handleDeleteRow('directorates', item.id)}
                          className="text-[#5A5A40] hover:text-[#3A4028] p-1 rounded hover:bg-[#E8E6D9]"
                          title="Delete Row"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

