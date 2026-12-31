import React, { useState } from 'react';
import { HYGIENE_PROTOCOLS_DATA, HygieneProtocolDefinition } from '../../data/cleaningChecklistsData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ShieldCheck, Sparkles, CheckCircle2, Clock, AlertTriangle, Plus, Check } from 'lucide-react';

export interface HygieneDashboardViewProps {
  onLogAutoclave?: () => void;
  onInspectProtocol?: (protocol: HygieneProtocolDefinition) => void;
  branchName?: string;
}

export const HygieneDashboardView: React.FC<HygieneDashboardViewProps> = ({
  onLogAutoclave,
  onInspectProtocol,
  branchName = 'Indiranagar 100ft Flagship',
}) => {
  const [protocols, setProtocols] = useState<HygieneProtocolDefinition[]>(HYGIENE_PROTOCOLS_DATA);
  const [completedProtocols, setCompletedProtocols] = useState<string[]>(['prot-01', 'prot-03']);

  const handleToggleComplete = (id: string) => {
    if (completedProtocols.includes(id)) {
      setCompletedProtocols(completedProtocols.filter((pId) => pId !== id));
    } else {
      setCompletedProtocols([...completedProtocols, id]);
    }
  };

  const hygieneScore = Math.round(
    (completedProtocols.length / protocols.length) * 100
  );

  return (
    <div className="space-y-6 text-xs">
      {/* KPI Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">
            Sanitation Compliance Index
          </span>
          <div className="font-serif text-3xl font-bold text-emerald-700 flex items-center gap-2">
            <span>{hygieneScore}%</span>
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
          </div>
          <span className="text-[11px] text-stone-500">
            NABH Hospital Standard Asepsis Grade
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">
            Active Treatment Suites
          </span>
          <div className="font-serif text-3xl font-bold text-stone-900">
            8 Sterilized
          </div>
          <span className="text-[11px] text-emerald-700 font-semibold">
            Zero bio-hazard incidents reported
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">
            Autoclave Sterilizer Status
          </span>
          <div className="font-serif text-3xl font-bold text-[#8C2D4A]">
            134°C Ready
          </div>
          <span className="text-[11px] text-stone-500">
            Euronda Class B Vacuum Cycle Tested
          </span>
        </div>
      </div>

      {/* Protocols & SOP Checklist */}
      <div className="bg-white rounded-3xl border border-[#E8DFC8] p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-[#F3EDE2]">
          <div>
            <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#8C2D4A]" />
              Hospital-Grade Hygiene & Sterilization Standard Operating Procedures
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Active disinfection checklists for {branchName}
            </p>
          </div>

          {onLogAutoclave && (
            <Button
              variant="primary"
              size="xs"
              leftIcon={<ShieldCheck className="w-3.5 h-3.5" />}
              onClick={onLogAutoclave}
            >
              Log Autoclave Cycle
            </Button>
          )}
        </div>

        <div className="space-y-3">
          {protocols.map((prot) => {
            const isDone = completedProtocols.includes(prot.id);

            return (
              <div
                key={prot.id}
                className={`p-4 rounded-2xl border transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                  isDone
                    ? 'bg-emerald-50/40 border-emerald-200'
                    : 'bg-[#FAF7F2] border-[#E8DFC8]'
                }`}
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                      {prot.code}
                    </span>
                    <strong className="text-stone-900 text-xs">{prot.title}</strong>
                    <Badge variant={isDone ? 'success' : 'warning'} size="xs">
                      {isDone ? 'Sterilized' : 'Pending Turnover'}
                    </Badge>
                  </div>

                  <div className="text-[11px] text-stone-600 flex items-center gap-4 flex-wrap">
                    <span>Zone: <strong>{prot.zone}</strong></span>
                    <span>Frequency: <strong>{prot.frequency}</strong></span>
                    <span>Standard: <strong>{prot.safetyStandardReference}</strong></span>
                  </div>

                  {/* Checklist Items Preview */}
                  <div className="space-y-1 pt-1 border-t border-stone-200/60">
                    {prot.mandatoryChecklistItems.slice(0, 2).map((item, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-[11px] text-stone-600">
                        <Check className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant={isDone ? 'outline' : 'primary'}
                    size="xs"
                    onClick={() => handleToggleComplete(prot.id)}
                  >
                    {isDone ? 'Mark Pending' : 'Verify & Sign Off'}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
