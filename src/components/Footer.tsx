import React from 'react';
import { useOari } from '../context/OariContext';
import { Sprout, MapPin, Mail, Phone, FileSpreadsheet, Layers, Building2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language, setActiveTab, setIsSyncModalOpen, syncStatus, lastSyncedAt } = useOari();

  return (
    <footer className="bg-emerald-950 text-white border-t border-emerald-900 pt-12 pb-8 px-4 mt-12 text-xs font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
        {/* Col 1: Institute Branding */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shadow-inner">
              <Sprout className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white leading-tight font-serif-theme tracking-wide">
                Oromia Agricultural Research Institute
              </h3>
              <p className="text-[11px] text-emerald-300 font-semibold">
                Insiititiyuutii Qorannoo Qonna Oromiyaa (IQQO)
              </p>
            </div>
          </div>

          <p className="text-emerald-100/80 leading-relaxed text-[11px]">
            Coordinating multi-disciplinary scientific research across 10 Directorates and 19 Centers (18 Centers + HQ Finfinnee) to elevate agricultural production, climate resilience, and farmer livelihoods across Oromia.
          </p>

          <button
            onClick={() => setIsSyncModalOpen(true)}
            className="inline-flex items-center gap-2 bg-emerald-900 hover:bg-emerald-800 text-emerald-200 px-3 py-1.5 rounded-full border border-emerald-700 text-[11px] font-mono transition-all shadow-sm"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
            <span>Sheet Sync: {syncStatus} ({lastSyncedAt || 'Active'})</span>
          </button>
        </div>

        {/* Col 2: Headquarters Contact */}
        <div className="space-y-3">
          <h4 className="font-bold text-xs uppercase tracking-widest text-emerald-400">
            Headquarters (HQ) Finfinnee
          </h4>
          <div className="space-y-2.5 text-emerald-100/90 text-[11px]">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                Finfinnee (Addis Ababa), Nifas Silk Lafto, Near Mamo Area{' '}
                <a
                  href="https://maps.app.goo.gl/phrHKh9TU8WoKYNZ9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-300 hover:text-white font-bold underline ml-1"
                >
                  (View Google Map)
                </a>
              </span>
            </div>
            <div className="flex items-center gap-2 font-medium">
              <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
              <a href="mailto:boqolo@gmail.com" className="hover:text-white underline decoration-emerald-500/50">boqolo@gmail.com</a>
            </div>
            <div className="flex items-center gap-2 font-mono font-semibold text-emerald-300">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <a href="tel:+251912120269" className="hover:text-white">+251912120269</a>
            </div>
          </div>
        </div>

        {/* Col 3: Quick Portal Links */}
        <div className="space-y-3">
          <h4 className="font-bold text-white text-xs uppercase tracking-widest text-[#E0DBC7]">
            Portal Navigation
          </h4>
          <ul className="space-y-1.5 text-[#D4D1C0] text-[11px]">
            <li>
              <button onClick={() => setActiveTab('directorates')} className="hover:text-white transition-colors">
                10 Research Directorates
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('centers')} className="hover:text-white transition-colors">
                18 Research Centers + HQ Finfinnee
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('projects')} className="hover:text-white transition-colors">
                Live Research Projects Pipeline
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('technologies')} className="hover:text-white transition-colors">
                Certified Released Technologies
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('simulator')} className="hover:text-white transition-colors">
                Interactive Google Sheet Simulator
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4: Regional Scope */}
        <div className="space-y-3">
          <h4 className="font-bold text-white text-xs uppercase tracking-widest text-[#E0DBC7]">
            Institutional Scope
          </h4>
          <p className="text-[#D4D1C0] text-[11px] leading-relaxed">
            Integrating 10 Directorates and 18 Centers across Arsi, Bale, Borena, Guji, Hararghe, Shewa, Wollega, Jimma, and Bedele zones into a single dynamic research database.
          </p>
        </div>
      </div>

      {/* Bottom Legal */}
      <div className="max-w-7xl mx-auto pt-6 border-t border-[#3A4028] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#8A846B]">
        <div>
          © 2026 Oromia Agricultural Research Institute (Insiititiyuutii Qorannoo Qonna Oromiyaa - IQQO). All Rights Reserved.
        </div>
        <div>
          Real-time Google Sheets Content Synchronization System
        </div>
      </div>
    </footer>
  );
};

