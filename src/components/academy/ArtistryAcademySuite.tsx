import React, { useState } from 'react';
import { CertificationCourseCatalogView } from './CertificationCourseCatalogView';
import { SpecialistSkillMatrixTable } from './SpecialistSkillMatrixTable';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  GraduationCap,
  Award,
  BookOpen,
  Users,
  CheckCircle2
} from 'lucide-react';

export const ArtistryAcademySuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'catalog' | 'skills'>('catalog');

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#1E2E2A] to-[#24453D] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <GraduationCap className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Artistry Education & Technician Mastery
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Aura In-House Artistry Academy & CEU Matrix
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Standardized haute artistry training across French balayage painting, CDSCO medical diode laser safety, and Russian dry manicure apex architecture.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center shrink-0">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Accreditation
            </span>
            <strong className="font-serif text-xl font-bold text-white block">Paris HCF</strong>
            <span className="text-[9px] text-emerald-300 font-medium">L'Oréal Partner</span>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              CEU Compliance
            </span>
            <strong className="font-serif text-xl font-bold text-[#D4AF37] block">100%</strong>
            <span className="text-[9px] text-stone-200 font-medium">All Chairs Certified</span>
          </div>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 overflow-x-auto text-xs">
        {[
          { id: 'catalog', label: 'Continuing Education (CEU) Course Catalog', icon: GraduationCap },
          { id: 'skills', label: 'Specialist Credential & Skill Matrix', icon: Award },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#8C2D4A] text-white shadow-xs'
                  : 'bg-white text-stone-600 hover:bg-[#FAF7F2] border border-[#E8DFC8]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'catalog' && <CertificationCourseCatalogView />}
      {activeTab === 'skills' && <SpecialistSkillMatrixTable />}
    </div>
  );
};
