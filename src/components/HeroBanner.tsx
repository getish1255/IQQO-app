import React, { useState } from 'react';
import { useOari } from '../context/OariContext';
import {
  Layers,
  MapPin,
  FileText,
  Award,
  Sparkles,
  Edit3,
  X,
  Save,
  Check
} from 'lucide-react';

export const HeroBanner: React.FC = () => {
  const {
    language,
    directorates,
    centers,
    projects,
    technologies,
    heroOverview,
    updateHeroOverview,
    setActiveTab,
    setIsSyncModalOpen,
    setIsAiModalOpen,
    requireAdmin
  } = useOari();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    titleEn: heroOverview.titleEn,
    titleOm: heroOverview.titleOm,
    descEn: heroOverview.descEn,
    descOm: heroOverview.descOm
  });
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleOpenEdit = () => {
    requireAdmin(() => {
      setFormData({
        titleEn: heroOverview.titleEn,
        titleOm: heroOverview.titleOm,
        descEn: heroOverview.descEn,
        descOm: heroOverview.descOm
      });
      setIsEditModalOpen(true);
    }, 'Authenticate as Admin to edit the portal Hero Overview information.');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateHeroOverview(formData);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      setIsEditModalOpen(false);
    }, 800);
  };

  return (
    <section className="relative bg-gradient-to-b from-emerald-50/90 via-emerald-50/40 to-white text-slate-900 overflow-hidden py-10 px-4 border-b border-emerald-200/80">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-5">
            {/* Live Sheet Pill Badge & Edit Info Button */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100/80 border border-emerald-300 text-emerald-950 text-xs font-sans font-bold shadow-2xs">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse shadow-[0_0_8px_#10b981]" />
                <span>
                  {language === 'en'
                    ? 'Real-Time Google Sheets Sync Engine Active'
                    : 'Systeema Qorannoo Google Sheets Dhugaa Active'}
                </span>
                <button
                  onClick={() => setIsSyncModalOpen(true)}
                  className="underline text-emerald-800 hover:text-emerald-950 ml-1 font-extrabold"
                >
                  Configure Sheet
                </button>
              </div>

              {/* Edit Info Button */}
              <button
                onClick={handleOpenEdit}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 text-xs font-bold font-sans transition-all shadow-2xs"
                title="Edit Overview Header & Description"
              >
                <Edit3 className="w-3.5 h-3.5 text-amber-800" />
                <span>Edit Info</span>
              </button>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-emerald-950 tracking-tight leading-tight font-serif-theme">
              {language === 'en' ? (
                heroOverview.titleEn
              ) : (
                heroOverview.titleOm
              )}
            </h1>

            <p className="text-sm md:text-base text-slate-700 leading-relaxed font-sans max-w-2xl font-medium">
              {language === 'en' ? heroOverview.descEn : heroOverview.descOm}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2 font-sans">
              <button
                onClick={() => setActiveTab('directorates')}
                className="px-5 py-2.5 rounded-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs tracking-wide transition-all shadow-md flex items-center gap-2 border border-emerald-700"
              >
                <Layers className="w-4 h-4 text-emerald-300" />
                <span>Explore 10 Directorates</span>
              </button>

              <button
                onClick={() => setActiveTab('centers')}
                className="px-5 py-2.5 rounded-full bg-emerald-100 hover:bg-emerald-200 text-emerald-950 font-bold text-xs transition-all border border-emerald-300 flex items-center gap-2 shadow-2xs"
              >
                <MapPin className="w-4 h-4 text-emerald-700" />
                <span>18 Centers & 1 HQ Map</span>
              </button>

              <button
                onClick={() => setIsAiModalOpen(true)}
                className="px-5 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs transition-all shadow-md flex items-center gap-2 border border-emerald-600"
              >
                <Sparkles className="w-4 h-4 text-emerald-200" />
                <span>AI Research Officer</span>
              </button>
            </div>
          </div>

          {/* Right Metrics & Quick Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 font-sans">
            {/* Stat 1: 10 Directorates */}
            <div
              onClick={() => setActiveTab('directorates')}
              className="p-4 rounded-xl bg-white border border-emerald-200 hover:border-emerald-600 transition-all cursor-pointer group hover:-translate-y-0.5 shadow-xs"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800 group-hover:scale-105 transition-transform border border-emerald-200">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase font-bold text-emerald-700 tracking-widest">
                  Structure
                </span>
              </div>
              <div className="text-2xl md:text-3xl font-extrabold text-emerald-950">
                {directorates.length}
              </div>
              <div className="text-xs font-bold text-slate-800 mt-0.5">
                Research Directorates
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                Crop, Livestock, Biotech & Engineering
              </p>
            </div>

            {/* Stat 2: 19 Centers + HQ */}
            <div
              onClick={() => setActiveTab('centers')}
              className="p-4 rounded-xl bg-white border border-emerald-200 hover:border-emerald-600 transition-all cursor-pointer group hover:-translate-y-0.5 shadow-xs"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800 group-hover:scale-105 transition-transform border border-emerald-200">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase font-bold text-emerald-700 tracking-widest">
                  Network
                </span>
              </div>
              <div className="text-2xl md:text-3xl font-extrabold text-emerald-950">
                {centers.length}
              </div>
              <div className="text-xs font-bold text-slate-800 mt-0.5">
                18 Centers + 1 HQ
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                18 Regional ARCs + 1 HQ Finfinnee
              </p>
            </div>

            {/* Stat 3: Active Projects */}
            <div
              onClick={() => setActiveTab('projects')}
              className="p-4 rounded-xl bg-white border border-emerald-200 hover:border-emerald-600 transition-all cursor-pointer group hover:-translate-y-0.5 shadow-xs"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800 group-hover:scale-105 transition-transform border border-emerald-200">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase font-bold text-emerald-700 tracking-widest">
                  Live Trials
                </span>
              </div>
              <div className="text-2xl md:text-3xl font-extrabold text-emerald-950">
                {projects.length}
              </div>
              <div className="text-xs font-bold text-slate-800 mt-0.5">
                Research Trials
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                Synced from Google Sheets
              </p>
            </div>

            {/* Stat 4: Released Technologies */}
            <div
              onClick={() => setActiveTab('technologies')}
              className="p-4 rounded-xl bg-white border border-emerald-200 hover:border-emerald-600 transition-all cursor-pointer group hover:-translate-y-0.5 shadow-xs"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800 group-hover:scale-105 transition-transform border border-emerald-200">
                  <Award className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase font-bold text-emerald-700 tracking-widest">
                  Certified
                </span>
              </div>
              <div className="text-2xl md:text-3xl font-extrabold text-emerald-950">
                {technologies.length}+
              </div>
              <div className="text-xs font-bold text-slate-800 mt-0.5">
                Technologies Released
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                High-yielding seeds & implements
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal: Edit Overview Header */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-emerald-200 space-y-5 animate-in fade-in zoom-in-95 duration-150 my-8 font-sans">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-lg">
                <Edit3 className="w-5 h-5 text-emerald-600" />
                <span>Edit Hero Overview Banner Information</span>
              </div>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs font-medium text-slate-700">
              {/* English Title */}
              <div>
                <label className="block text-slate-800 font-bold mb-1">
                  Main Headline Title (English)
                </label>
                <input
                  type="text"
                  required
                  value={formData.titleEn}
                  onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden font-serif-theme text-sm font-bold"
                  placeholder="Empowering Oromia Through Agricultural Science & Innovation"
                />
              </div>

              {/* Afaan Oromoo Title */}
              <div>
                <label className="block text-slate-800 font-bold mb-1">
                  Main Headline Title (Afaan Oromoo)
                </label>
                <input
                  type="text"
                  required
                  value={formData.titleOm}
                  onChange={(e) => setFormData({ ...formData, titleOm: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden font-serif-theme text-sm font-bold"
                  placeholder="Saayinsii fi Saayinsii Qonnaatiin Oromiyaa Misoomsuu"
                />
              </div>

              {/* English Description */}
              <div>
                <label className="block text-slate-800 font-bold mb-1">
                  Overview Paragraph (English)
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.descEn}
                  onChange={(e) => setFormData({ ...formData, descEn: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden font-sans"
                  placeholder="Oromia Agricultural Research Institute (IQQO) coordinates multi-disciplinary agricultural research..."
                />
              </div>

              {/* Afaan Oromoo Description */}
              <div>
                <label className="block text-slate-800 font-bold mb-1">
                  Overview Paragraph (Afaan Oromoo)
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.descOm}
                  onChange={(e) => setFormData({ ...formData, descOm: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden font-sans"
                  placeholder="Insiititiyuutii Qorannoo Qonna Oromiyaa (IQQO) qorannoo qonnaa damee 10..."
                />
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
                >
                  {saveSuccess ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-200" />
                      <span>Saved!</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Save Updates</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
