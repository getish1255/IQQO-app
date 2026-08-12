import React, { useState } from 'react';
import { useOari } from '../context/OariContext';
import { ResearchCenter } from '../types/oari';
import {
  MapPin,
  Building2,
  Phone,
  Mail,
  User,
  Compass,
  ArrowRight,
  Filter,
  CheckCircle,
  Sparkles,
  Layers,
  Edit2,
  Trash2,
  X,
  Save,
  Lock,
  Plus,
  RotateCcw
} from 'lucide-react';

export const CentersView: React.FC = () => {
  const {
    centers,
    language,
    searchQuery,
    setSelectedCenterId,
    setActiveTab,
    updateCenter,
    addCustomRow,
    deleteRow,
    resetToDefaults,
    requireAdmin,
    isAdminLoggedIn
  } = useOari();

  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  // Edit Center Modal State
  const [editingCenter, setEditingCenter] = useState<ResearchCenter | null>(null);

  // Add Center Modal State
  const [isAddingModalOpen, setIsAddingModalOpen] = useState<boolean>(false);
  const [newCenterForm, setNewCenterForm] = useState({
    name: '',
    nameOromo: '',
    type: 'Research Center',
    zone: 'East Shewa Zone',
    location: '',
    establishedYear: '2005',
    directorName: '',
    contactEmail: '',
    contactPhone: '+251 11 000 0000',
    lat: '8.5',
    lng: '38.8',
    activeProjects: '12',
    staffCount: '75',
    mandate: '',
    featuredCommodities: 'Cereals, Livestock, Soil'
  });

  const handleOpenEdit = (center: ResearchCenter) => {
    requireAdmin(() => {
      setEditingCenter({ ...center });
    }, 'Editing Research Center information requires Admin authentication.');
  };

  const handleDeleteCenter = (id: string, name: string) => {
    requireAdmin(() => {
      if (confirm(`Are you sure you want to delete research center: "${name}"?`)) {
        deleteRow('centers', id);
      }
    }, 'Deleting a Research Center requires Admin authentication.');
  };

  const handleSaveCenter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCenter) return;
    updateCenter(editingCenter.id, editingCenter);
    setEditingCenter(null);
  };

  const handleOpenAddModal = () => {
    requireAdmin(() => {
      setIsAddingModalOpen(true);
    }, 'Adding a new Research Center requires Admin authentication.');
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCustomRow('centers', { ...newCenterForm });
    setIsAddingModalOpen(false);
    setNewCenterForm({
      name: '',
      nameOromo: '',
      type: 'Research Center',
      zone: 'East Shewa Zone',
      location: '',
      establishedYear: '2005',
      directorName: '',
      contactEmail: '',
      contactPhone: '+251 11 000 0000',
      lat: '8.5',
      lng: '38.8',
      activeProjects: '12',
      staffCount: '75',
      mandate: '',
      featuredCommodities: 'Cereals, Livestock, Soil'
    });
  };

  const filtered = centers.filter((center) => {
    // Type filter
    if (selectedTypeFilter !== 'ALL' && center.type !== selectedTypeFilter) {
      return false;
    }
    // Search query
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      center.name.toLowerCase().includes(q) ||
      center.nameOromo.toLowerCase().includes(q) ||
      center.zone.toLowerCase().includes(q) ||
      center.location.toLowerCase().includes(q) ||
      center.mandate.toLowerCase().includes(q) ||
      center.featuredCommodities.some((c) => c.toLowerCase().includes(q))
    );
  });

  return (
    <section className="py-8 px-4 max-w-7xl mx-auto space-y-6">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E0DBC7] pb-4">
        <div>
          <div className="flex items-center gap-2 text-[#5A5A40] text-xs font-bold font-sans uppercase tracking-widest mb-1">
            <Building2 className="w-4 h-4 text-[#527941]" />
            <span>OARI Regional Footprint</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-light italic text-[#3A4028] tracking-tight">
            18 Research Centers + 1 Headquarters
          </h2>
          <p className="text-xs md:text-sm text-[#8A846B] font-sans mt-1 max-w-3xl">
            {language === 'en'
              ? 'Headquarters (HQ) Finfinnee coordinating 18 specialized agricultural, engineering, aquatic, soil, apiculture, and dryland research centers across all agro-ecological zones of Oromia.'
              : 'Teessoo Madaala Olaanaa (HQ) Finfinnee fi wiirtulee qorannoo 18 Oromiyaa keessatti tamsa\'anii jiran.'}
          </p>
        </div>

        {/* View Mode & Filter Controls */}
        <div className="flex flex-wrap items-center gap-2 font-sans">
          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-3.5 py-2 rounded-full shadow-xs transition-all border border-emerald-700"
          >
            <Plus className="w-4 h-4 text-emerald-300" />
            <span>Add Research Center</span>
          </button>

          <button
            onClick={() => {
              requireAdmin(() => {
                resetToDefaults();
              }, 'Restoring default Centers requires Admin authentication.');
            }}
            className="flex items-center gap-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-950 font-bold text-xs px-3 py-2 rounded-full border border-emerald-300 shadow-2xs transition-all"
            title="Restore all default 19 IQQO Centers"
          >
            <RotateCcw className="w-3.5 h-3.5 text-emerald-700" />
            <span>Load Default 19</span>
          </button>

          <div className="bg-emerald-100/60 p-1 rounded-xl flex items-center gap-1 border border-emerald-200 text-xs font-bold">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1 rounded-lg font-bold transition-all ${
                viewMode === 'grid'
                  ? 'bg-emerald-800 text-white shadow-2xs'
                  : 'text-emerald-900 hover:text-emerald-950'
              }`}
            >
              Grid Directory
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1 rounded-lg font-bold transition-all ${
                viewMode === 'map'
                  ? 'bg-emerald-800 text-white shadow-2xs'
                  : 'text-emerald-900 hover:text-emerald-950'
              }`}
            >
              Regional Map Pin Locator
            </button>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-sans font-medium">
        <span className="text-[#8A846B] flex items-center gap-1 mr-1">
          <Filter className="w-3.5 h-3.5" /> Filter by Type:
        </span>

        {['ALL', 'HQ', 'Research Center', 'Engineering Center', 'Soil Center'].map((type) => (
          <button
            key={type}
            onClick={() => setSelectedTypeFilter(type)}
            className={`px-3 py-1.5 rounded-lg transition-all border ${
              selectedTypeFilter === type
                ? 'bg-[#5A5A40] text-white font-semibold border-[#3A4028] shadow-2xs'
                : 'bg-white text-[#2D3319] hover:bg-[#FAF9F5] border-[#E0DBC7]'
            }`}
          >
            {type === 'ALL' ? `All Locations (${centers.length})` : type}
          </button>
        ))}
      </div>

      {/* VIEW MODE 1: GRID DIRECTORY */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 font-sans">
          {filtered.map((center) => (
            <div
              key={center.id}
              className={`rounded-xl border p-5 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between group ${
                center.type === 'HQ'
                  ? 'bg-[#3A4028] text-white border-[#2D3319]'
                  : 'bg-white text-[#2D3319] border-[#E0DBC7] hover:border-[#5A5A40]'
              }`}
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full border tracking-widest ${
                        center.type === 'HQ'
                          ? 'bg-[#E8E6D9] text-[#3A4028] border-[#D4D1C0] font-extrabold'
                          : center.type === 'Engineering Center'
                          ? 'bg-[#FAF9F5] text-[#5A5A40] border-[#E0DBC7]'
                          : center.type === 'Soil Center'
                          ? 'bg-[#FAF9F5] text-[#527941] border-[#E0DBC7]'
                          : 'bg-[#FAF9F5] text-[#3A4028] border-[#E0DBC7]'
                      }`}
                    >
                      {center.type}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEdit(center)}
                        className={`p-1 rounded-md transition-all flex items-center gap-1 text-[10px] font-semibold ${
                          center.type === 'HQ'
                            ? 'bg-[#5A5A40] text-white hover:bg-[#2D3319]'
                            : 'bg-[#FAF9F5] text-[#5A5A40] hover:bg-[#E8E6D9] border border-[#E0DBC7]'
                        }`}
                        title="Edit Research Center Details"
                      >
                        <Edit2 className="w-3 h-3" />
                        <span>Edit Info</span>
                      </button>
                      <button
                        onClick={() => handleDeleteCenter(center.id, center.name)}
                        className={`p-1 rounded-md transition-all flex items-center text-[10px] font-semibold ${
                          center.type === 'HQ'
                            ? 'bg-[#5A5A40] text-rose-300 hover:bg-rose-900 hover:text-white'
                            : 'bg-[#FAF9F5] text-rose-700 hover:bg-rose-100 hover:text-rose-900 border border-[#E0DBC7]'
                        }`}
                        title="Delete Research Center"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <span
                    className={`text-[11px] font-mono flex items-center gap-1 ${
                      center.type === 'HQ' ? 'text-[#E0DBC7]' : 'text-[#8A846B]'
                    }`}
                  >
                    <Compass className="w-3 h-3 text-[#527941]" />
                    Est. {center.establishedYear}
                  </span>
                </div>

                {/* Title & Oromo Title */}
                <h3
                  className={`font-bold text-base leading-snug group-hover:text-[#527941] transition-colors font-serif-theme ${
                    center.type === 'HQ' ? 'text-white' : 'text-[#3A4028]'
                  }`}
                >
                  {center.name}
                </h3>
                <p
                  className={`text-xs font-semibold mb-3 ${
                    center.type === 'HQ' ? 'text-[#E0DBC7]' : 'text-[#8A846B]'
                  }`}
                >
                  {center.nameOromo}
                </p>

                {/* Zone & Location */}
                <div className="flex flex-col gap-1 text-xs mb-3 font-medium opacity-90">
                  <div className="flex items-center gap-1.5">
                    <MapPin
                      className={`w-3.5 h-3.5 shrink-0 ${
                        center.type === 'HQ' ? 'text-emerald-300' : 'text-emerald-600'
                      }`}
                    />
                    <span>
                      {center.zone} • {center.location}
                    </span>
                  </div>
                  {center.type === 'HQ' && (
                    <a
                      href="https://maps.app.goo.gl/phrHKh9TU8WoKYNZ9"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-emerald-300 hover:text-white font-bold underline flex items-center gap-1 pl-5"
                    >
                      <span>Open in Google Maps</span>
                    </a>
                  )}
                </div>

                {/* Mandate */}
                <p
                  className={`text-xs leading-relaxed mb-4 line-clamp-3 ${
                    center.type === 'HQ' ? 'text-[#D4D1C0]' : 'text-[#2D3319]/80'
                  }`}
                >
                  {center.mandate}
                </p>

                {/* Featured Commodities */}
                <div className="space-y-1 mb-4">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-widest block ${
                      center.type === 'HQ' ? 'text-[#D4D1C0]/80' : 'text-[#8A846B]'
                    }`}
                  >
                    Focus Commodities / Thrust
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {center.featuredCommodities.map((item, i) => (
                      <span
                        key={i}
                        className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                          center.type === 'HQ'
                            ? 'bg-[#5A5A40] text-white border border-[#3A4028]'
                            : 'bg-[#FAF9F5] text-[#2D3319] border border-[#E0DBC7]'
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact Footer */}
              <div
                className={`pt-3 border-t text-xs space-y-1 ${
                  center.type === 'HQ' ? 'border-[#5A5A40]' : 'border-[#E0DBC7]'
                }`}
              >
                <div className="flex items-center gap-1.5 font-medium text-[11px]">
                  <User className="w-3.5 h-3.5 text-[#527941] shrink-0" />
                  <span className="truncate">{center.directorName}</span>
                </div>
                <div className="flex items-center justify-between text-[11px] opacity-80 pt-1">
                  <div className="flex items-center gap-1">
                    <Mail className="w-3 h-3 text-[#527941]" />
                    <span>{center.contactEmail}</span>
                  </div>
                  <div className="flex items-center gap-1 font-mono">
                    <Phone className="w-3 h-3 text-[#527941]" />
                    <span>{center.contactPhone}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW MODE 2: MAP PIN LOCATOR VIEW */}
      {viewMode === 'map' && (
        <div className="bg-[#3A4028] rounded-2xl p-6 text-white border border-[#2D3319] space-y-6 shadow-md font-sans">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#5A5A40] pb-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2 font-serif-theme">
                <Compass className="w-5 h-5 text-[#E0DBC7]" />
                Regional GIS Center Map Coordinates Across Oromia
              </h3>
              <p className="text-xs text-[#D4D1C0] mt-0.5">
                Geographic location mapping for HQ Finfinnee + 18 Agricultural Research Centers
              </p>
            </div>
            <div className="text-xs bg-[#5A5A40] text-[#E0DBC7] px-3 py-1.5 rounded-full border border-[#D4D1C0] font-semibold">
              19 Registered Locations Active
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((c) => (
              <div
                key={c.id}
                className="p-3.5 rounded-xl bg-[#5A5A40]/60 border border-[#8A846B]/40 hover:border-[#E0DBC7] transition-all text-xs space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-bold text-white leading-tight font-serif-theme">{c.name}</span>
                  <span className="text-[10px] font-mono bg-[#3A4028] text-[#E0DBC7] px-2 py-0.5 rounded border border-[#8A846B] shrink-0">
                    {c.coordinates.lat.toFixed(2)}°N, {c.coordinates.lng.toFixed(2)}°E
                  </span>
                </div>
                <p className="text-[#E0DBC7] text-[11px] font-semibold">{c.zone} • {c.location}</p>
                <p className="text-[#D4D1C0] text-[11px] line-clamp-2">{c.mandate}</p>
                {c.type === 'HQ' && (
                  <a
                    href="https://maps.app.goo.gl/phrHKh9TU8WoKYNZ9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-white font-bold text-[11px] underline pt-1"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Open HQ in Google Maps</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
      {/* EDIT CENTER MODAL */}
      {editingCenter && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-xl border border-[#E0DBC7] max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E0DBC7] pb-3">
              <div className="flex items-center gap-2">
                <Edit2 className="w-5 h-5 text-[#527941]" />
                <h3 className="font-bold text-lg text-[#3A4028] font-serif-theme">
                  Edit Research Center Information
                </h3>
              </div>
              <button
                onClick={() => setEditingCenter(null)}
                className="p-1 rounded-lg text-[#8A846B] hover:bg-[#FAF9F5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCenter} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Center Name (English)</label>
                <input
                  type="text"
                  required
                  value={editingCenter.name}
                  onChange={(e) => setEditingCenter({ ...editingCenter, name: e.target.value })}
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Name (Afaan Oromoo)</label>
                <input
                  type="text"
                  value={editingCenter.nameOromo}
                  onChange={(e) => setEditingCenter({ ...editingCenter, nameOromo: e.target.value })}
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Zone</label>
                  <input
                    type="text"
                    value={editingCenter.zone}
                    onChange={(e) => setEditingCenter({ ...editingCenter, zone: e.target.value })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Location / City</label>
                  <input
                    type="text"
                    value={editingCenter.location}
                    onChange={(e) => setEditingCenter({ ...editingCenter, location: e.target.value })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Center Director</label>
                  <input
                    type="text"
                    value={editingCenter.directorName}
                    onChange={(e) => setEditingCenter({ ...editingCenter, directorName: e.target.value })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#3A4028] mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={editingCenter.contactPhone}
                    onChange={(e) => setEditingCenter({ ...editingCenter, contactPhone: e.target.value })}
                    className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Contact Email</label>
                <input
                  type="email"
                  value={editingCenter.contactEmail}
                  onChange={(e) => setEditingCenter({ ...editingCenter, contactEmail: e.target.value })}
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Research Mandate & Thrust</label>
                <textarea
                  rows={3}
                  value={editingCenter.mandate}
                  onChange={(e) => setEditingCenter({ ...editingCenter, mandate: e.target.value })}
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-[#3A4028] mb-1">Featured Commodities (comma-separated)</label>
                <input
                  type="text"
                  value={Array.isArray(editingCenter.featuredCommodities) ? editingCenter.featuredCommodities.join(', ') : editingCenter.featuredCommodities}
                  onChange={(e) => setEditingCenter({ ...editingCenter, featuredCommodities: e.target.value.split(',').map(s => s.trim()) })}
                  className="w-full p-2 border border-[#E0DBC7] rounded-lg bg-[#FAF9F5] text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#E0DBC7]">
                <button
                  type="button"
                  onClick={() => setEditingCenter(null)}
                  className="px-4 py-2 border border-[#E0DBC7] rounded-full text-xs font-bold text-[#5A5A40] hover:bg-[#FAF9F5]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#5A5A40] hover:bg-[#3A4028] text-white font-bold text-xs rounded-full flex items-center gap-1.5 shadow-2xs"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Center Updates</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add New Research Center Modal */}
      {isAddingModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-emerald-200 animate-in fade-in zoom-in duration-150 font-sans max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-emerald-100 mb-4 sticky top-0 bg-white z-10">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-800">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-emerald-950 text-base">
                    Add New Research Center
                  </h3>
                  <p className="text-xs text-slate-500">
                    Register a new IQQO research center or station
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
                <label className="block font-bold text-slate-800 mb-1">Center Name (English)</label>
                <input
                  type="text"
                  required
                  value={newCenterForm.name}
                  onChange={(e) => setNewCenterForm({ ...newCenterForm, name: e.target.value })}
                  placeholder="e.g., Jimma Agricultural Research Center"
                  className="w-full p-2.5 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Center Name (Afaan Oromoo)</label>
                <input
                  type="text"
                  required
                  value={newCenterForm.nameOromo}
                  onChange={(e) => setNewCenterForm({ ...newCenterForm, nameOromo: e.target.value })}
                  placeholder="e.g., Wiirtuu Qorannoo Qonnaa Jimmaa"
                  className="w-full p-2.5 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Center Type</label>
                  <select
                    value={newCenterForm.type}
                    onChange={(e) => setNewCenterForm({ ...newCenterForm, type: e.target.value as any })}
                    className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white font-medium"
                  >
                    <option value="Research Center">Research Center</option>
                    <option value="Soil Center">Soil Center</option>
                    <option value="Engineering Center">Engineering Center</option>
                    <option value="HQ">HQ</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Zone / Administrative Region</label>
                  <input
                    type="text"
                    required
                    value={newCenterForm.zone}
                    onChange={(e) => setNewCenterForm({ ...newCenterForm, zone: e.target.value })}
                    placeholder="e.g., Jimma Zone"
                    className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Location Town</label>
                  <input
                    type="text"
                    required
                    value={newCenterForm.location}
                    onChange={(e) => setNewCenterForm({ ...newCenterForm, location: e.target.value })}
                    placeholder="e.g., Jimma Town, Melko"
                    className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Established Year</label>
                  <input
                    type="number"
                    value={newCenterForm.establishedYear}
                    onChange={(e) => setNewCenterForm({ ...newCenterForm, establishedYear: e.target.value })}
                    className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Director Name</label>
                  <input
                    type="text"
                    required
                    value={newCenterForm.directorName}
                    onChange={(e) => setNewCenterForm({ ...newCenterForm, directorName: e.target.value })}
                    placeholder="e.g., Dr. Feyissa Tolessa"
                    className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Contact Email</label>
                  <input
                    type="email"
                    required
                    value={newCenterForm.contactEmail}
                    onChange={(e) => setNewCenterForm({ ...newCenterForm, contactEmail: e.target.value })}
                    placeholder="jimma@oari.gov.et"
                    className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Contact Phone</label>
                  <input
                    type="text"
                    value={newCenterForm.contactPhone}
                    onChange={(e) => setNewCenterForm({ ...newCenterForm, contactPhone: e.target.value })}
                    placeholder="+251 47 111 0101"
                    className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Staff Count</label>
                  <input
                    type="number"
                    value={newCenterForm.staffCount}
                    onChange={(e) => setNewCenterForm({ ...newCenterForm, staffCount: e.target.value })}
                    className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Latitude Coordinate</label>
                  <input
                    type="text"
                    value={newCenterForm.lat}
                    onChange={(e) => setNewCenterForm({ ...newCenterForm, lat: e.target.value })}
                    placeholder="7.67"
                    className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Longitude Coordinate</label>
                  <input
                    type="text"
                    value={newCenterForm.lng}
                    onChange={(e) => setNewCenterForm({ ...newCenterForm, lng: e.target.value })}
                    placeholder="36.83"
                    className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Research Mandate & Regional Thrust</label>
                <textarea
                  rows={2}
                  required
                  value={newCenterForm.mandate}
                  onChange={(e) => setNewCenterForm({ ...newCenterForm, mandate: e.target.value })}
                  placeholder="Focus on Coffee & Spices research, Highland crops..."
                  className="w-full p-2 border border-emerald-200 rounded-xl bg-emerald-50/50 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Featured Commodities (comma-separated)</label>
                <input
                  type="text"
                  value={newCenterForm.featuredCommodities}
                  onChange={(e) => setNewCenterForm({ ...newCenterForm, featuredCommodities: e.target.value })}
                  placeholder="Coffee, Spices, Fruits, Enset"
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
                  <span>Add Research Center</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

