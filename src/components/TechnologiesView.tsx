import React, { useState } from 'react';
import { useOari } from '../context/OariContext';
import {
  Award,
  Filter,
  CheckCircle2,
  Building2,
  Calendar,
  Sparkles,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';

export const TechnologiesView: React.FC = () => {
  const { technologies, language, searchQuery } = useOari();
  const [selectedCat, setSelectedCat] = useState<string>('ALL');

  const filtered = technologies.filter((t) => {
    if (selectedCat !== 'ALL' && t.category !== selectedCat) {
      return false;
    }
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      t.name.toLowerCase().includes(q) ||
      t.releasingCenter.toLowerCase().includes(q) ||
      t.targetAgroEcology.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q)
    );
  });

  return (
    <section className="py-8 px-4 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E0DBC7] pb-4">
        <div>
          <div className="flex items-center gap-2 text-[#5A5A40] text-xs font-bold font-sans uppercase tracking-widest mb-1">
            <Award className="w-4 h-4 text-[#527941]" />
            <span>Official OARI Technology Repository</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-light italic text-[#3A4028] tracking-tight">
            Certified Released Technologies
          </h2>
          <p className="text-xs md:text-sm text-[#8A846B] font-sans mt-1 max-w-3xl">
            {language === 'en'
              ? 'High-yielding crop varieties, improved livestock breeds, farm machinery, soil acidity management formulas, and bio-fertilizer packages released by OARI centers.'
              : 'Teknooloojiiwwan sanyii, beeyladaa, maashinaarii qonnaa fi eegumsa biyyee Oromiyaa keessatti ba\'an.'}
          </p>
        </div>

        <div className="text-xs bg-[#E8E6D9] text-[#3A4028] px-3.5 py-2 rounded-full border border-[#D4D1C0] font-sans font-semibold shrink-0 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-[#527941]" />
          <span>{filtered.length} Approved Packages</span>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-sans font-medium bg-[#FAF9F5] p-3 rounded-xl border border-[#E0DBC7]">
        <span className="text-[#8A846B] flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" /> Category:
        </span>
        {[
          'ALL',
          'Crop Variety',
          'Livestock Breed',
          'Farm Machinery',
          'Soil Management',
          'Food Product',
          'Biotech Solution'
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

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 font-sans">
        {filtered.map((tech) => (
          <div
            key={tech.id}
            className="bg-white rounded-xl border border-[#E0DBC7] hover:border-[#5A5A40] p-5 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between group space-y-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#FAF9F5] text-[#3A4028] border border-[#E0DBC7] tracking-widest">
                  {tech.category}
                </span>
                <span className="text-xs font-mono font-bold text-[#8A846B] flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-[#8A846B]" />
                  {tech.releaseYear}
                </span>
              </div>

              <h3 className="font-bold text-base text-[#3A4028] group-hover:text-[#527941] transition-colors leading-snug font-serif-theme">
                {tech.name}
              </h3>

              <p className="text-xs text-[#2D3319]/80 mt-2 leading-relaxed">
                {tech.description}
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#E0DBC7] text-xs">
              <div className="flex items-center justify-between text-[11px] bg-[#FAF9F5] p-2 rounded-lg border border-[#E0DBC7]">
                <span className="text-[#8A846B]">Yield Potential / Capacity:</span>
                <span className="font-bold text-[#3A4028] font-mono flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-[#527941]" />
                  {tech.yieldPotential}
                </span>
              </div>

              <div className="text-[11px] space-y-1 text-[#2D3319]">
                <div className="flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#527941] shrink-0" />
                  <span className="font-semibold text-[#3A4028]">{tech.releasingCenter}</span>
                </div>
                <div className="text-[10px] text-[#8A846B] pl-5">
                  Ecology: {tech.targetAgroEcology}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

