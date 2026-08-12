import React, { useState } from 'react';
import { useOari } from '../context/OariContext';
import { Announcement } from '../types/oari';
import {
  AlertOctagon,
  Calendar,
  MapPin,
  Filter,
  Megaphone,
  Plus,
  Image as ImageIcon,
  Edit3,
  Trash2,
  X,
  Upload,
  Link as LinkIcon,
  ZoomIn,
  Save,
  Check
} from 'lucide-react';

export const AnnouncementsView: React.FC = () => {
  const {
    announcements,
    language,
    searchQuery,
    addCustomRow,
    updateAnnouncement,
    deleteRow,
    requireAdmin
  } = useOari();

  const [selectedCat, setSelectedCat] = useState<string>('ALL');

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingAnn, setEditingAnn] = useState<Announcement | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    titleOromo: '',
    category: 'Institutional Update' as Announcement['category'],
    sourceLocation: 'Headquarters (HQ) – Finfinnee',
    date: new Date().toISOString().split('T')[0],
    content: '',
    isUrgent: false,
    imageUrl: ''
  });

  const [imageInputType, setImageInputType] = useState<'upload' | 'url'>('upload');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filtered = announcements.filter((ann) => {
    if (selectedCat !== 'ALL' && ann.category !== selectedCat) {
      return false;
    }
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      ann.title.toLowerCase().includes(q) ||
      ann.titleOromo.toLowerCase().includes(q) ||
      ann.sourceLocation.toLowerCase().includes(q) ||
      ann.content.toLowerCase().includes(q)
    );
  });

  const handleOpenAddModal = () => {
    requireAdmin(() => {
      setEditingAnn(null);
      setFormData({
        title: '',
        titleOromo: '',
        category: 'Institutional Update',
        sourceLocation: 'Headquarters (HQ) – Finfinnee',
        date: new Date().toISOString().split('T')[0],
        content: '',
        isUrgent: false,
        imageUrl: ''
      });
      setIsModalOpen(true);
    }, 'Authenticate as Admin to add new institutional advisories with pictures.');
  };

  const handleOpenEditModal = (ann: Announcement) => {
    requireAdmin(() => {
      setEditingAnn(ann);
      setFormData({
        title: ann.title,
        titleOromo: ann.titleOromo,
        category: ann.category,
        sourceLocation: ann.sourceLocation,
        date: ann.date,
        content: ann.content,
        isUrgent: ann.isUrgent,
        imageUrl: ann.imageUrl || ''
      });
      setIsModalOpen(true);
    }, 'Authenticate as Admin to edit this announcement advisory.');
  };

  const handleDelete = (id: string, title: string) => {
    requireAdmin(() => {
      if (confirm(`Are you sure you want to remove announcement: "${title}"?`)) {
        deleteRow('announcements', id);
      }
    }, 'Authenticate as Admin to delete announcements.');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert('Image file size is too large. Please select a photo under 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        setFormData(prev => ({ ...prev, imageUrl: dataUrl }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAnn) {
      updateAnnouncement(editingAnn.id, formData);
    } else {
      addCustomRow('announcements', formData);
    }
    setIsModalOpen(false);
  };

  return (
    <section className="py-8 px-4 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E0DBC7] pb-4">
        <div>
          <div className="flex items-center gap-2 text-[#5A5A40] text-xs font-bold font-sans uppercase tracking-widest mb-1">
            <Megaphone className="w-4 h-4 text-[#527941]" />
            <span>Live Field Bulletins & News</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-light italic text-[#3A4028] tracking-tight">
            Institutional Advisories & Announcements
          </h2>
          <p className="text-xs md:text-sm text-[#8A846B] font-sans mt-1 max-w-3xl">
            {language === 'en'
              ? 'Real-time research updates, emergency pest alerts, field days, and technology release bulletins with field pictures pushed live.'
              : 'Oduu, eegumsa biqiltuu fi beeksisa wiirtulee qorannoo Oromiyaa irraa ka\'an mul\'isa suuraatiin.'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 font-sans">
          <button
            onClick={handleOpenAddModal}
            className="px-4 py-2 rounded-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-all border border-emerald-700"
          >
            <Plus className="w-4 h-4 text-emerald-300" />
            <ImageIcon className="w-3.5 h-3.5 text-emerald-300" />
            <span>+ Add Announcement</span>
          </button>

          <div className="text-xs bg-[#E8E6D9] text-[#3A4028] px-3.5 py-2 rounded-full border border-[#D4D1C0] font-semibold">
            {filtered.length} Advisories
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-sans font-medium bg-[#FAF9F5] p-3 rounded-xl border border-[#E0DBC7]">
        <span className="text-[#8A846B] flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" /> Category:
        </span>
        {[
          'ALL',
          'Research Breakthrough',
          'Technology Release',
          'Field Day',
          'Call for Proposals',
          'Institutional Update'
        ].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-3 py-1.5 rounded-lg transition-all border ${
              selectedCat === cat
                ? 'bg-[#5A5A40] text-white font-semibold border-[#3A4028] shadow-2xs'
                : 'bg-white text-[#2D3319] hover:bg-[#FAF9F5] border-[#E0DBC7]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-4 font-sans">
        {filtered.map((ann) => (
          <div
            key={ann.id}
            className={`p-5 rounded-2xl border transition-all space-y-4 ${
              ann.isUrgent
                ? 'bg-amber-50/50 border-amber-300 shadow-2xs'
                : 'bg-white border-[#E0DBC7] hover:border-[#5A5A40]'
            }`}
          >
            {/* Top Badge & Date */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {ann.isUrgent ? (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-800 text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 shadow-2xs">
                    <AlertOctagon className="w-3 h-3 text-amber-200" /> Urgent Priority
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FAF9F5] text-[#3A4028] border border-[#E0DBC7] text-[10px] font-bold uppercase tracking-widest">
                    {ann.category}
                  </span>
                )}

                <span className="text-xs text-[#8A846B] flex items-center gap-1 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#527941]" />
                  {ann.sourceLocation}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-[#8A846B] flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {ann.date}
                </span>

                {/* Admin Quick Action Controls */}
                <div className="flex items-center gap-1 pl-2 border-l border-slate-200">
                  <button
                    onClick={() => handleOpenEditModal(ann)}
                    className="p-1 rounded-md text-slate-500 hover:text-emerald-800 hover:bg-emerald-50 transition-all"
                    title="Edit Announcement & Picture"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(ann.id, ann.title)}
                    className="p-1 rounded-md text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-all"
                    title="Delete Announcement"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Content Body with Bounded Picture Layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
              {/* Text Information */}
              <div className={`${ann.imageUrl ? 'md:col-span-8' : 'md:col-span-12'} space-y-2`}>
                <h3 className="font-bold text-base md:text-lg text-[#3A4028] leading-snug font-serif-theme">
                  {ann.title}
                </h3>
                <p className="text-xs font-semibold text-[#8A846B]">
                  {ann.titleOromo}
                </p>
                <p className="text-xs md:text-sm text-[#2D3319]/90 leading-relaxed pt-1">
                  {ann.content}
                </p>
              </div>

              {/* Bounded Picture within Section Range */}
              {ann.imageUrl && (
                <div className="md:col-span-4 relative group">
                  <div
                    onClick={() => setLightboxImage(ann.imageUrl || null)}
                    className="relative overflow-hidden rounded-xl border border-[#D4D1C0] bg-slate-100 max-h-48 shadow-2xs cursor-pointer group"
                  >
                    <img
                      src={ann.imageUrl}
                      alt={ann.title}
                      className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80';
                      }}
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold gap-1.5 backdrop-blur-2xs">
                      <ZoomIn className="w-4 h-4" />
                      <span>View Picture</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1 italic text-center">
                    Click photo to enlarge
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Announcement Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto font-sans">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-emerald-200 space-y-5 animate-in fade-in zoom-in-95 duration-150 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 text-emerald-950 font-bold text-lg">
                <ImageIcon className="w-5 h-5 text-emerald-700" />
                <span>{editingAnn ? 'Edit Institutional Advisory' : 'Create New Announcement / Field Bulletin'}</span>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-medium text-slate-700">
              {/* Category & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-800 font-bold mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden bg-white"
                  >
                    <option value="Research Breakthrough">Research Breakthrough</option>
                    <option value="Technology Release">Technology Release</option>
                    <option value="Field Day">Field Day</option>
                    <option value="Call for Proposals">Call for Proposals</option>
                    <option value="Institutional Update">Institutional Update</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-800 font-bold mb-1">Source Location / ARC Center</label>
                  <input
                    type="text"
                    required
                    value={formData.sourceLocation}
                    onChange={(e) => setFormData({ ...formData, sourceLocation: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden"
                    placeholder="e.g. Sinana Agricultural Research Center"
                  />
                </div>
              </div>

              {/* Title En & Title Om */}
              <div>
                <label className="block text-slate-800 font-bold mb-1">Advisory Title (English)</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden font-bold text-slate-900"
                  placeholder="e.g. Bako Research Center Releases High-Yield Hybrid Maize"
                />
              </div>

              <div>
                <label className="block text-slate-800 font-bold mb-1">Advisory Title (Afaan Oromoo)</label>
                <input
                  type="text"
                  required
                  value={formData.titleOromo}
                  onChange={(e) => setFormData({ ...formData, titleOromo: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden"
                  placeholder="e.g. Wiirtuun Qorannoo Baakoo Akaakuu Qamadii Haarawaa Milkeesse"
                />
              </div>

              {/* Date & Urgent Priority */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <div>
                  <label className="block text-slate-800 font-bold mb-1">Bulletin Date</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden"
                  />
                </div>

                <div className="pt-4">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={formData.isUrgent}
                      onChange={(e) => setFormData({ ...formData, isUrgent: e.target.checked })}
                      className="w-4 h-4 text-emerald-600 rounded-sm border-slate-300 focus:ring-emerald-500"
                    />
                    <span className="font-bold text-amber-900">Mark as Urgent Priority Alert</span>
                  </label>
                </div>
              </div>

              {/* Details / Content */}
              <div>
                <label className="block text-slate-800 font-bold mb-1">Advisory Content & Details</label>
                <textarea
                  required
                  rows={4}
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden"
                  placeholder="Write full text details of the announcement, trial findings, or event schedule..."
                />
              </div>

              {/* Picture Upload / Link Section */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-slate-900 font-bold flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-emerald-700" />
                    <span>Attach Advisory Picture / Field Photo</span>
                  </label>
                  <div className="flex items-center gap-1 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setImageInputType('upload')}
                      className={`px-2.5 py-1 rounded-md font-bold transition-all ${
                        imageInputType === 'upload'
                          ? 'bg-emerald-800 text-white'
                          : 'bg-white text-slate-600 border border-slate-200'
                      }`}
                    >
                      <Upload className="w-3 h-3 inline mr-1" />
                      Upload File
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageInputType('url')}
                      className={`px-2.5 py-1 rounded-md font-bold transition-all ${
                        imageInputType === 'url'
                          ? 'bg-emerald-800 text-white'
                          : 'bg-white text-slate-600 border border-slate-200'
                      }`}
                    >
                      <LinkIcon className="w-3 h-3 inline mr-1" />
                      Web URL
                    </button>
                  </div>
                </div>

                {imageInputType === 'upload' ? (
                  <div>
                    <label className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-slate-300 hover:border-emerald-600 rounded-xl bg-white cursor-pointer transition-all">
                      <Upload className="w-6 h-6 text-emerald-700 mb-1" />
                      <span className="text-xs font-bold text-slate-800">Choose Image File from Device</span>
                      <span className="text-[10px] text-slate-400 mt-0.5">Supports PNG, JPG, WEBP (Max 5MB)</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                ) : (
                  <div>
                    <input
                      type="url"
                      value={formData.imageUrl}
                      onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-emerald-600 outline-hidden bg-white"
                      placeholder="https://images.unsplash.com/photo-... or Google Drive image URL"
                    />
                  </div>
                )}

                {/* Live Image Preview */}
                {formData.imageUrl && (
                  <div className="flex items-center gap-3 pt-2">
                    <img
                      src={formData.imageUrl}
                      alt="Preview"
                      className="w-20 h-16 object-cover rounded-lg border border-slate-300 shadow-2xs"
                    />
                    <div className="flex-1 text-[11px] text-slate-600">
                      <span className="font-bold text-emerald-800 block">Picture Attached Successfully!</span>
                      <span className="text-slate-400">Photo will display cleanly inside the advisory bulletin.</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, imageUrl: '' })}
                      className="text-xs text-rose-600 hover:underline font-bold"
                    >
                      Remove Photo
                    </button>
                  </div>
                )}
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-bold flex items-center gap-1.5 shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingAnn ? 'Save Announcement Changes' : 'Publish Announcement'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lightbox Zoom Modal */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center space-y-2">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-slate-300 p-1"
            >
              <X className="w-7 h-7" />
            </button>
            <img
              src={lightboxImage}
              alt="Enlarged view"
              className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl border border-white/20"
            />
            <p className="text-xs text-slate-300 font-sans">Click anywhere to close photo viewer</p>
          </div>
        </div>
      )}
    </section>
  );
};
