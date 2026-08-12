import React, { useState } from 'react';
import { useOari } from '../context/OariContext';
import { Directorate } from '../types/oari';
import {
  Wheat,
  Beef,
  Trees,
  Apple,
  Cog,
  Layers,
  Coffee,
  ShieldAlert,
  LineChart,
  Dna,
  ArrowRight,
  User,
  Mail,
  FileText,
  Edit2,
  Trash2,
  X,
  Save,
  Plus,
  RotateCcw,
  Sparkles
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  Wheat: <Wheat className="w-6 h-6 text-emerald-800" />,
  Beef: <Beef className="w-6 h-6 text-emerald-800" />,
  Trees: <Trees className="w-6 h-6 text-emerald-800" />,
  Apple: <Apple className="w-6 h-6 text-emerald-800" />,
  Cog: <Cog className="w-6 h-6 text-emerald-800" />,
  Layers: <Layers className="w-6 h-6 text-emerald-800" />,
  Coffee: <Coffee className="w-6 h-6 text-emerald-800" />,
  ShieldAlert: <ShieldAlert className="w-6 h-6 text-emerald-800" />,
  LineChart: <LineChart className="w-6 h-6 text-emerald-800" />,
  Dna: <Dna className="w-6 h-6 text-emerald-800" />
};

export const DirectoratesView: React.FC = () => {
  const {
    directorates,
    language,
    searchQuery,
    setSelectedDirectorateId,
    setActiveTab,
    updateDirectorate,
    addCustomRow,
    deleteRow,
    resetToDefaults,
    requireAdmin
  } = useOari();

  const [editingDir, setEditingDir] = useState<Directorate | null>(null);
  const [isAddingModalOpen, setIsAddingModalOpen] = useState<boolean>(false);
  const [newDirForm, setNewDirForm] = useState({
    name: '',
    nameOromo: '',
    description: '',
    head: '',
    email: '',
    researchFocus: 'Breeding, Soil Management, Yield',
    activeProjectsCount: '5',
    technologiesReleasedCount: '10'
  });

  const handleOpenEdit = (dir: Directorate) => {
    requireAdmin(() => {
      setEditingDir({ ...dir });
    }, 'Editing Directorate information requires Admin authentication.');
  };

  const handleDelete = (id: string, name: string) => {
    requireAdmin(() => {
      if (confirm(`Are you sure you want to delete directorate: "${name}"?`)) {
        deleteRow('directorates', id);
      }
    }, 'Deleting a Directorate requires Admin authentication.');
  };

  const handleSaveDir = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDir) return;
    updateDirectorate(editingDir.id, editingDir);
    setEditingDir(null);
  };

  const handleOpenAddModal = () => {
    requireAdmin(() => {
      setIsAddingModalOpen(true);
    }, 'Adding a new Directorate requires Admin authentication.');
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCustomRow('directorates', {
      name: newDirForm.name,
      nameOromo: newDirForm.nameOromo,
      description: newDirForm.description,
      head: newDirForm.head,
      email: newDirForm.email,
      researchFocus: newDirForm.researchFocus,
      activeProjectsCount: newDirForm.activeProjectsCount,
      technologiesReleasedCount: newDirForm.technologiesReleasedCount
    });
    setIsAddingModalOpen(false);
    setNewDirForm({
      name: '',
      nameOromo: '',
      description: '',
      head: '',
      email: '',
      researchFocus: 'Breeding, Soil Management, Yield',
      activeProjectsCount: '5',
      technologiesReleasedCount: '10'
    });
  };

  const filtered = directorates.filter((d) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      d.name.toLowerCase().includes(q) ||
      d.nameOromo.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q) ||
      d.researchFocus.some((f) => f.toLowerCase().includes(q))
    );
  });

  return (
    <section className="py-8 px-4 max-w-7xl mx-auto space-y-6">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-emerald-200 pb-4">
        <div>
          <div className="flex items-center gap-2 text-emerald-800 text-xs font-extrabold font-sans uppercase tracking-widest mb-1">
            <Layers className="w-4 h-4 text-emerald-600" />
            <span>OARI Institutional Architecture</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-emerald-950 tracking-tight">
            10 Research Directorates
          </h2>
          <p className="text-xs md:text-sm text-slate-600 font-sans mt-1 max-w-3xl font-medium">
            {language === 'en'
              ? 'Core thematic directorates driving scientific innovation, technology multiplication, resource conservation, and agricultural extension across Oromia.'
              : 'Qajeelchota qorannoo qonnaa murteessoo saayinsii, teknolojii, qabeenya uumamaa fi babal\'ina qonnaa Oromiyaa keessatti geggeessan.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-sans shrink-0">
          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-3.5 py-2 rounded-full shadow-xs transition-all border border-emerald-700"
          >
            <Plus className="w-4 h-4 text-emerald-300" />
            <span>Add Directorate</span>
          </button>

          <button
            onClick={() => {
              requireAdmin(() => {
                resetToDefaults();
              }, 'Restoring default Directorates requires Admin authentication.');
            }}
            className="flex items-center gap-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-950 font-bold text-xs px-3 py-2 rounded-full border border-emerald-300 shadow-2xs transition-all"
            title="Restore all default 10 IQQO Directorates"
          >
            <RotateCcw className="w-3.5 h-3.5 text-emerald-700" />
            <span>Load Default 10</span>
          </button>

          <div className="text-xs bg-emerald-100/80 text-emerald-950 px-3.5 py-2 rounded-full border border-emerald-300 font-sans font-bold">
            Showing {filtered.length} of {directorates.length}
          </div>
        </div>
      </div>

      {/* Directorates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 font-sans">
        {filtered.map((dir) => (
          <div
            key={dir.id}
            className="bg-white rounded-xl border border-[#E0DBC7] hover:border-[#5A5A40] p-5 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between group"
          >
            <div>
              {/* Header with Icon & Counts */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-[#FAF9F5] border border-[#E0DBC7] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    {ICON_MAP[dir.iconName] || <Layers className="w-6 h-6 text-[#5A5A40]" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-[#3A4028] group-hover:text-[#527941] transition-colors leading-tight font-serif-theme">
                      {dir.name}
                    </h3>
                    <p className="text-xs text-[#8A846B] font-semibold mt-0.5">
                      {dir.nameOromo}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => handleOpenEdit(dir)}
                    className="px-2 py-1 rounded-md bg-[#FAF9F5] text-[#5A5A40] hover:bg-[#E8E6D9] border border-[#E0DBC7] font-semibold text-[10px] flex items-center gap-1 transition-all"
                    title="Edit Directorate Information"
                  >
                    <Edit2 className="w-3 h-3 text-[#527941]" />
                    <span>Edit Info</span>
                  </button>
                  <button
                    onClick={() => handleDelete(dir.id, dir.name)}
                    className="p-1 rounded-md bg-[#FAF9F5] text-rose-700 hover:bg-rose-100 hover:text-rose-900 border border-[#E0DBC7] font-semibold transition-all"
                    title="Delete Directorate"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-[#2D3319]/80 leading-relaxed mb-4">
                {dir.description}
              </p>

              {/* Research Focus Pills */}
              <div className="space-y-1.5 mb-4">
                <span className="text-[10px] font-bold text-[#8A846B] uppercase tracking-widest block">
                  Core Scientific Priorities
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {dir.researchFocus.map((focus, i) => (
                    <span
                      key={i}
                      className="text-[11px] bg-[#FAF9F5] hover:bg-[#E8E6D9] text-[#2D3319] px-2.5 py-0.5 rounded-md border border-[#E0DBC7] font-medium transition-colors"
                    >
                      {focus}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer with Director Contact & Action */}
            <div className="pt-3 border-t border-[#E0DBC7] flex items-center justify-between gap-3 mt-2 text-xs">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-[#3A4028] font-semibold text-[11px]">
                  <User className="w-3.5 h-3.5 text-[#527941]" />
                  <span>{dir.head}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#8A846B] text-[10px]">
                  <Mail className="w-3.5 h-3.5 text-[#8A846B]" />
                  <span>{dir.email}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedDirectorateId(dir.id);
                  setActiveTab('projects');
                }}
                className="px-3.5 py-1.5 bg-[#5A5A40] hover:bg-[#3A4028] text-white font-semibold text-xs rounded-full transition-all flex items-center gap-1 shadow-2xs shrink-0"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Trials</span>
                <ArrowRight className="w-3 h-3 ml-0.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* EDIT DIRECTORATE MODAL */}
      {editingDir && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-xl border border-[#E0DBC7] max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E0DBC7] pb-3">
              <div className="flex items-center gap-2">
                <Edit2 className="w-5 h-5 text-[#527941]" />
                <h3 className="font-bold text-lg text-[#3A4028] font-serif-theme">
                  Edit Directorate Information
                </h3>
              </div>
              <button
                onClick={() => setEditingDir(null)}
                className="p-1 rounded-lg text-[#8A846B] hover:bg-[#FAF9F5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveDir} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Directorate Name (English)</label>
                <input
                  type="text"
                  required
                  value={editingDir.name}
                  onChange={(e) => setEditingDir({ ...editingDir, name: e.target.value })}
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Name (Afaan Oromoo)</label>
                <input
                  type="text"
                  value={editingDir.nameOromo}
                  onChange={(e) => setEditingDir({ ...editingDir, nameOromo: e.target.value })}
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Director Head</label>
                  <input
                    type="text"
                    value={editingDir.head}
                    onChange={(e) => setEditingDir({ ...editingDir, head: e.target.value })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Contact Email</label>
                  <input
                    type="email"
                    value={editingDir.email}
                    onChange={(e) => setEditingDir({ ...editingDir, email: e.target.value })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Active Projects Count</label>
                  <input
                    type="number"
                    value={editingDir.activeProjectsCount}
                    onChange={(e) => setEditingDir({ ...editingDir, activeProjectsCount: parseInt(e.target.value) || 0 })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Technologies Released</label>
                  <input
                    type="number"
                    value={editingDir.technologiesReleasedCount}
                    onChange={(e) => setEditingDir({ ...editingDir, technologiesReleasedCount: parseInt(e.target.value) || 0 })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Description / Mandate</label>
                <textarea
                  rows={3}
                  value={editingDir.description}
                  onChange={(e) => setEditingDir({ ...editingDir, description: e.target.value })}
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Core Scientific Priorities (comma-separated)</label>
                <input
                  type="text"
                  value={Array.isArray(editingDir.researchFocus) ? editingDir.researchFocus.join(', ') : editingDir.researchFocus}
                  onChange={(e) => setEditingDir({ ...editingDir, researchFocus: e.target.value.split(',').map(s => s.trim()) })}
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#E0DBC7]">
                <button
                  type="button"
                  onClick={() => setEditingDir(null)}
                  className="px-4 py-2 border border-[#E0DBC7] rounded-full text-xs font-bold text-[#5A5A40] hover:bg-[#FAF9F5]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#5A5A40] hover:bg-[#3A4028] text-white font-bold text-xs rounded-full flex items-center gap-1.5 shadow-2xs"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Directorate Updates</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Add New Directorate Modal */}
      {isAddingModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-emerald-200 animate-in fade-in zoom-in duration-150 font-sans">
            <div className="flex items-center justify-between pb-3 border-b border-emerald-100 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-800">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-emerald-950 text-base">
                    Add New Directorate
                  </h3>
                  <p className="text-xs text-slate-500">
                    Register a new research directorate in IQQO portal
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsAddingModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-800 mb-1">Directorate Name (English)</label>
                <input
                  type="text"
                  required
                  value={newDirForm.name}
                  onChange={(e) => setNewDirForm({ ...newDirForm, name: e.target.value })}
                  placeholder="e.g., Agricultural Biotechnology Research Directorate"
                  className="w-full p-2.5 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Directorate Name (Afaan Oromoo)</label>
                <input
                  type="text"
                  required
                  value={newDirForm.nameOromo}
                  onChange={(e) => setNewDirForm({ ...newDirForm, nameOromo: e.target.value })}
                  placeholder="e.g., Qajeelcha Qorannoo Baayyoteeknoolojii Qonnaa"
                  className="w-full p-2.5 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Director Head</label>
                  <input
                    type="text"
                    required
                    value={newDirForm.head}
                    onChange={(e) => setNewDirForm({ ...newDirForm, head: e.target.value })}
                    placeholder="e.g., Dr. Asefa Kena"
                    className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Contact Email</label>
                  <input
                    type="email"
                    required
                    value={newDirForm.email}
                    onChange={(e) => setNewDirForm({ ...newDirForm, email: e.target.value })}
                    placeholder="biotech@oari.gov.et"
                    className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Active Projects</label>
                  <input
                    type="number"
                    value={newDirForm.activeProjectsCount}
                    onChange={(e) => setNewDirForm({ ...newDirForm, activeProjectsCount: e.target.value })}
                    className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Tech Released</label>
                  <input
                    type="number"
                    value={newDirForm.technologiesReleasedCount}
                    onChange={(e) => setNewDirForm({ ...newDirForm, technologiesReleasedCount: e.target.value })}
                    className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Description / Mandate</label>
                <textarea
                  rows={2}
                  required
                  value={newDirForm.description}
                  onChange={(e) => setNewDirForm({ ...newDirForm, description: e.target.value })}
                  placeholder="Describe the research mandate, crop or livestock focus, and strategic goals..."
                  className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Research Focus (comma-separated)</label>
                <input
                  type="text"
                  value={newDirForm.researchFocus}
                  onChange={(e) => setNewDirForm({ ...newDirForm, researchFocus: e.target.value })}
                  placeholder="e.g. Plant Breeding, Soil Health, Post-Harvest"
                  className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-emerald-100">
                <button
                  type="button"
                  onClick={() => setIsAddingModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-full text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-full flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4 text-emerald-300" />
                  <span>Add Directorate</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

