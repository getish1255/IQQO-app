import React, { useState } from 'react';
import { useOari } from '../context/OariContext';
import {
  FileText,
  Filter,
  User,
  Building2,
  Calendar,
  DollarSign,
  Layers,
  Clock,
  Sparkles,
  Tag
} from 'lucide-react';

export const ProjectsView: React.FC = () => {
  const {
    projects,
    directorates,
    centers,
    language,
    searchQuery,
    selectedDirectorateId,
    setSelectedDirectorateId,
    syncStatus
  } = useOari();

  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  const filtered = projects.filter((p) => {
    // Status filter
    if (selectedStatus !== 'ALL' && p.status !== selectedStatus) {
      return false;
    }
    // Directorate filter
    if (selectedDirectorateId && p.directorateId !== selectedDirectorateId) {
      return false;
    }
    // Search query
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.directorateName.toLowerCase().includes(q) ||
      p.centerName.toLowerCase().includes(q) ||
      p.leadScientist.toLowerCase().includes(q) ||
      p.impactSummary.toLowerCase().includes(q) ||
      p.commodities.some((c) => c.toLowerCase().includes(q))
    );
  });

  return (
    <section className="py-8 px-4 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E0DBC7] pb-4">
        <div>
          <div className="flex items-center gap-2 text-[#5A5A40] text-xs font-bold font-sans uppercase tracking-widest mb-1">
            <FileText className="w-4 h-4 text-[#527941]" />
            <span>Synced Google Sheets Data Pipeline</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-light italic text-[#3A4028] tracking-tight">
            Scientific Research Trials & Projects
          </h2>
          <p className="text-xs md:text-sm text-[#8A846B] font-sans mt-1 max-w-3xl">
            {language === 'en'
              ? 'Multi-location agricultural research trials, field breeding evaluations, and mechanization scaling across Oromia.'
              : 'Qorannoo qonnaa fi yaalii saayinsii Oromiyaa keessatti geggeeffamaa jiru.'}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-sans font-semibold bg-[#E8E6D9] text-[#3A4028] px-3.5 py-2 rounded-full border border-[#D4D1C0]">
          <span className="w-2 h-2 rounded-full bg-[#527941] shadow-[0_0_8px_#527941]" />
          <span>{filtered.length} Active Records</span>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF9F5] p-3.5 rounded-xl border border-[#E0DBC7] text-xs font-sans font-medium">
        {/* Status Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[#8A846B] flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Trial Status:
          </span>
          {['ALL', 'Field Testing', 'Scaling Up', 'Ongoing', 'Completed'].map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-3 py-1.5 rounded-lg transition-all border ${
                selectedStatus === st
                  ? 'bg-[#5A5A40] text-white font-semibold border-[#3A4028] shadow-2xs'
                  : 'bg-white text-[#2D3319] hover:bg-[#FAF9F5] border-[#E0DBC7]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Directorate Reset if selected */}
        {selectedDirectorateId && (
          <button
            onClick={() => setSelectedDirectorateId(null)}
            className="text-xs text-[#5A5A40] hover:underline font-semibold bg-[#E8E6D9] px-2.5 py-1 rounded border border-[#D4D1C0]"
          >
            Clear Directorate Filter ×
          </button>
        )}
      </div>

      {/* Projects List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 font-sans">
        {filtered.map((proj) => (
          <div
            key={proj.id}
            className="bg-white rounded-xl border border-[#E0DBC7] hover:border-[#5A5A40] p-5 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between group space-y-4"
          >
            <div>
              {/* Header Badges */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border tracking-widest ${
                    proj.status === 'Field Testing'
                      ? 'bg-[#FAF9F5] text-[#527941] border-[#E0DBC7]'
                      : proj.status === 'Scaling Up'
                      ? 'bg-[#FAF9F5] text-[#5A5A40] border-[#E0DBC7]'
                      : proj.status === 'Completed'
                      ? 'bg-[#E8E6D9] text-[#3A4028] border-[#D4D1C0]'
                      : 'bg-[#FAF9F5] text-[#3A4028] border-[#E0DBC7]'
                  }`}
                >
                  {proj.status}
                </span>

                <span className="text-[10px] text-[#8A846B] font-mono flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#8A846B]" />
                  Updated {proj.lastUpdated}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-bold text-base text-[#3A4028] group-hover:text-[#527941] transition-colors leading-snug mb-2 font-serif-theme">
                {proj.title}
              </h3>

              {/* Impact Summary */}
              <p className="text-xs text-[#2D3319]/80 bg-[#FAF9F5] p-3 rounded-lg border border-[#E0DBC7] leading-relaxed mb-3">
                <strong className="text-[#3A4028] font-semibold block mb-0.5">
                  Expected Impact & Deliverables:
                </strong>
                {proj.impactSummary}
              </p>

              {/* Directorates & Center Location */}
              <div className="space-y-1.5 text-xs text-[#2D3319]">
                <div className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#527941] shrink-0" />
                  <span className="font-semibold text-[#3A4028]">{proj.directorateName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-[#527941] shrink-0" />
                  <span>{proj.centerName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-[#527941] shrink-0" />
                  <span>Principal Investigator: <strong className="text-[#3A4028]">{proj.leadScientist}</strong></span>
                </div>
              </div>
            </div>

            {/* Footer with Commodity Pills & Budget */}
            <div className="pt-3 border-t border-[#E0DBC7] flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-1">
                <Tag className="w-3 h-3 text-[#8A846B]" />
                {proj.commodities.map((c, i) => (
                  <span
                    key={i}
                    className="text-[10px] bg-[#FAF9F5] text-[#3A4028] px-2 py-0.5 rounded border border-[#E0DBC7] font-medium"
                  >
                    {c}
                  </span>
                ))}
              </div>

              <div className="text-right">
                <span className="text-[10px] text-[#8A846B] block font-mono">
                  Budget ({proj.fundingSource})
                </span>
                <span className="font-bold text-[#3A4028] text-xs font-mono">
                  {proj.budgetETB} ETB
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

