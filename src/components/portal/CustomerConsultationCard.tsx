import React from 'react';
import { CustomerProfileDetailed } from '../../types/customer';
import { Badge } from '../ui/Badge';
import { formatHumanDate } from '../../utils/formatters';
import { Sparkles, Scissors, ShieldAlert, CheckCircle2, AlertCircle, FileText } from 'lucide-react';

export interface CustomerConsultationCardProps {
  customer: CustomerProfileDetailed;
}

export const CustomerConsultationCard: React.FC<CustomerConsultationCardProps> = ({ customer }) => {
  const profile = customer.consultationProfile;

  return (
    <div className="space-y-6 text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-[#F3EDE2]">
        <div>
          <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#8C2D4A]" />
            Your Clinical Dermal & Trichology Diagnostics
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Professional records documented by our clinical aestheticians and master colourists
          </p>
        </div>

        {profile?.lastUpdated && (
          <span className="text-[10px] text-stone-400">
            Last Consultation: {formatHumanDate(profile.lastUpdated)}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Dermal Health Profile */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DFC8] space-y-3">
          <h4 className="font-serif font-bold text-sm text-stone-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#8C2D4A]" />
            Skin Profile & Sensitivities
          </h4>

          <div className="space-y-2 text-stone-700">
            <div className="flex justify-between py-1 border-b border-stone-100">
              <span className="text-stone-500">Dermal Skin Type:</span>
              <strong className="text-stone-900 font-bold">{profile?.skinType || 'Not Assessed'}</strong>
            </div>

            <div>
              <span className="text-stone-500 block mb-1">Target Skin Concerns:</span>
              <div className="flex flex-wrap gap-1">
                {profile?.primarySkinConcerns?.map((c, i) => (
                  <span key={i} className="px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#E8DFC8] text-stone-800 text-[11px]">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {profile?.allergies && profile.allergies.length > 0 && (
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-[11px] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>Known Allergies: <strong>{profile.allergies.join(', ')}</strong></span>
              </div>
            )}
          </div>
        </div>

        {/* Trichology Hair Profile */}
        <div className="p-5 rounded-2xl bg-white border border-[#E8DFC8] space-y-3">
          <h4 className="font-serif font-bold text-sm text-stone-900 flex items-center gap-2">
            <Scissors className="w-4 h-4 text-[#8C2D4A]" />
            Hair & Scalp Diagnostics
          </h4>

          <div className="space-y-2 text-stone-700">
            <div className="flex justify-between py-1 border-b border-stone-100">
              <span className="text-stone-500">Hair Fiber Texture:</span>
              <strong className="text-stone-900 font-bold">{profile?.hairType || 'Wavy'}</strong>
            </div>
            <div className="flex justify-between py-1 border-b border-stone-100">
              <span className="text-stone-500">Scalp Condition:</span>
              <strong className="text-stone-900">{profile?.scalpCondition || 'Normal'}</strong>
            </div>
            <div className="flex justify-between py-1 border-b border-stone-100">
              <span className="text-stone-500">Hair Porosity:</span>
              <strong className="text-stone-900">{profile?.hairPorosity || 'Medium'}</strong>
            </div>
            <div className="flex justify-between py-1 border-b border-stone-100">
              <span className="text-stone-500">Last Chemical Processing:</span>
              <span className="text-stone-700">{profile?.lastChemicalTreatmentDate || 'None'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Clinical Patch Test Records */}
      <div className="space-y-3 bg-white rounded-2xl border border-[#E8DFC8] p-5 shadow-xs">
        <h4 className="font-serif font-bold text-sm text-stone-900 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-[#8C2D4A]" />
          Certified Clinical Patch Tests On File
        </h4>

        {profile?.patchTestRecords?.length === 0 ? (
          <p className="text-stone-400 italic">No patch test records logged yet.</p>
        ) : (
          <div className="space-y-2">
            {profile?.patchTestRecords?.map((rec) => (
              <div
                key={rec.id}
                className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <strong className="text-stone-900 text-xs">{rec.treatmentName}</strong>
                    <Badge variant={rec.result.includes('Negative') ? 'success' : 'danger'} size="xs">
                      {rec.result}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    Tested on {rec.testedArea} • Administered by {rec.administeredBySpecialistName}
                  </p>
                </div>

                <div className="text-right text-[11px] text-stone-500 font-mono">
                  Valid Until: <strong className="text-stone-900">{formatHumanDate(rec.validUntil)}</strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
