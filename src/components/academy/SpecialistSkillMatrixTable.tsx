import React, { useState } from 'react';
import { SPECIALIST_SKILL_DOSSIERS, SpecialistSkillDossier } from '../../data/academyData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Award,
  CheckCircle2,
  GraduationCap,
  Calendar,
  Users,
  ShieldCheck,
  Plus
} from 'lucide-react';

export const SpecialistSkillMatrixTable: React.FC = () => {
  const [dossiers, setDossiers] = useState<SpecialistSkillDossier[]>(SPECIALIST_SKILL_DOSSIERS);

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-[#8C2D4A]" />
              Specialist Artistry Skill & Certification Ledger
            </h3>
            <Badge variant="gold" size="xs">
              Annual CEU Audit
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Active technician credential verification, CEU hours tracked, and recertification deadlines.
          </p>
        </div>

        <span className="text-[10px] text-stone-400 font-mono">
          {dossiers.length} Verified Specialists
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-[#E8DFC8]">
        <table className="w-full text-left">
          <thead className="bg-[#FAF7F2] text-stone-700 font-serif border-b border-[#E8DFC8]">
            <tr>
              <th className="p-3">Specialist Artisan</th>
              <th className="p-3">Mastery Tier</th>
              <th className="p-3">Verified Certifications</th>
              <th className="p-3 text-center">Total CEU Hours</th>
              <th className="p-3 text-center">Credential Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EDE2]">
            {dossiers.map((dossier) => (
              <tr key={dossier.staffId} className="hover:bg-stone-50/50">
                <td className="p-3">
                  <strong className="text-stone-900 block text-xs">{dossier.staffName}</strong>
                  <span className="text-[10px] text-stone-400 block font-sans">
                    {dossier.currentRole} • {dossier.branchName}
                  </span>
                </td>

                <td className="p-3">
                  <Badge variant={dossier.masteryTier === 'Creative Director' ? 'purple' : 'gold'} size="xs">
                    {dossier.masteryTier}
                  </Badge>
                </td>

                <td className="p-3">
                  <div className="space-y-1">
                    {dossier.completedCertifications.map((cert, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="text-stone-800 text-xs font-medium">
                          {cert.courseTitle} ({cert.scorePercent}%)
                        </span>
                        <span className="text-[9px] text-stone-400 font-mono">
                          Expires: {cert.validUntilDate}
                        </span>
                      </div>
                    ))}
                  </div>
                </td>

                <td className="p-3 text-center font-mono font-bold text-[#8C2D4A] text-sm">
                  {dossier.totalCeuHoursCompleted} hrs
                </td>

                <td className="p-3 text-center">
                  <Badge variant="success" size="xs" withDot>
                    Fully Compliant
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
