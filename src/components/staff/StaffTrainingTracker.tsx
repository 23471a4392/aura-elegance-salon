import React from 'react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatHumanDate } from '../../utils/formatters';
import { Award, CheckCircle2, Clock, ShieldCheck, GraduationCap } from 'lucide-react';

export interface TrainingCertificationItem {
  id: string;
  courseTitle: string;
  accreditingInstitution: string;
  category: string;
  assignedStaffNames: string[];
  completionStatus: 'Certified' | 'In Progress' | 'Renewal Required';
  certifiedDate: string;
  expiryDate: string;
  passingScore: string;
}

export const StaffTrainingTracker: React.FC = () => {
  const trainingModules: TrainingCertificationItem[] = [
    {
      id: 'trn-01',
      courseTitle: 'Alma Soprano ICE Laser Safety & Diode Fluence Protocols',
      accreditingInstitution: 'Alma Lasers Academy (Israel)',
      category: 'Medical Laser',
      assignedStaffNames: ['Dr. Priya Sharma'],
      completionStatus: 'Certified',
      certifiedDate: '2025-06-15',
      expiryDate: '2027-06-15',
      passingScore: '98%',
    },
    {
      id: 'trn-02',
      courseTitle: "L'Oréal Professionnel Paris Haute Coiffure Master Balayage",
      accreditingInstitution: "L'Oréal Academy Mumbai",
      category: 'Hair Colour Artistry',
      assignedStaffNames: ['Kavita Nair'],
      completionStatus: 'Certified',
      certifiedDate: '2025-09-20',
      expiryDate: '2027-09-20',
      passingScore: '100%',
    },
    {
      id: 'trn-03',
      courseTitle: 'HydraFacial Elite MD Advanced Lymphatic Drainage Masterclass',
      accreditingInstitution: 'The HydraFacial Company USA',
      category: 'Clinical Skin Aesthetics',
      assignedStaffNames: ['Dr. Priya Sharma'],
      completionStatus: 'Certified',
      certifiedDate: '2026-01-10',
      expiryDate: '2028-01-10',
      passingScore: '95%',
    },
    {
      id: 'trn-04',
      courseTitle: 'NABH Hospital Standard Autoclave CSSD Sterilization Protocol',
      accreditingInstitution: 'National Accreditation Board for Hospitals',
      category: 'Hygiene & Biosafety',
      assignedStaffNames: ['Sunita Devi', 'Rajesh Kumar'],
      completionStatus: 'Certified',
      certifiedDate: '2026-03-01',
      expiryDate: '2027-03-01',
      passingScore: '100%',
    },
  ];

  return (
    <div className="space-y-4 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-[#F3EDE2]">
        <div>
          <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#8C2D4A]" />
            Clinical Staff Accreditations & International Academy Certifications
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            CIDESCO, Alma Lasers, L'Oréal Haute Coiffure, and NABH biosafety certifications
          </p>
        </div>

        <span className="font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          100% Certified Technical Staff
        </span>
      </div>

      <div className="space-y-3">
        {trainingModules.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <strong className="text-stone-900 text-xs">{item.courseTitle}</strong>
                <Badge variant="success" size="xs" withDot>{item.completionStatus}</Badge>
              </div>
              <p className="text-[11px] text-stone-600">
                Academy: <strong>{item.accreditingInstitution}</strong> • Category: {item.category}
              </p>
              <p className="text-[10px] text-stone-400">
                Certified Staff: <strong className="text-stone-700">{item.assignedStaffNames.join(', ')}</strong> • Score: {item.passingScore}
              </p>
            </div>

            <div className="text-right text-[11px] text-stone-500 shrink-0 font-mono">
              <div>Issued: <strong>{formatHumanDate(item.certifiedDate)}</strong></div>
              <div>Valid Until: <strong className="text-stone-900">{formatHumanDate(item.expiryDate)}</strong></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
