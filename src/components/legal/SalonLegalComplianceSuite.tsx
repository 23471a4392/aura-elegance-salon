import React, { useState } from 'react';
import { SpecialistNdaAgreementModal } from './SpecialistNdaAgreementModal';
import { FormulationTradeSecretVaultView } from './FormulationTradeSecretVaultView';
import { MASTER_LEGAL_CONTRACTS, SalonLegalContract } from '../../data/salonLegalData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Scale,
  Lock,
  FileCheck,
  ShieldCheck,
  Plus
} from 'lucide-react';

export const SalonLegalComplianceSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'contracts' | 'secrets'>('contracts');
  const [isNdaModalOpen, setIsNdaModalOpen] = useState(false);
  const [contracts, setContracts] = useState<SalonLegalContract[]>(MASTER_LEGAL_CONTRACTS);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#241E2D] to-[#3B254A] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Scale className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Legal Covenants & Formulation IP Vault
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Salon Legal, NDA & Trade Secrets Suite
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Binding specialist 10km non-compete deeds, client non-solicitation covenants (₹25L liquidated damages), and AES-256 encrypted proprietary formulation vault.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="gold"
            size="md"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setIsNdaModalOpen(true)}
          >
            Execute Specialist NDA Deed
          </Button>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 overflow-x-auto text-xs">
        {[
          { id: 'contracts', label: 'Executed Specialist Non-Compete & NDA Covenants', icon: FileCheck },
          { id: 'secrets', label: 'Proprietary Formulation IP & Trade Secrets Vault', icon: Lock },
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

      {activeTab === 'contracts' && (
        <div className="p-6 rounded-2xl bg-white border border-[#E8DFC8] space-y-4 text-xs">
          <h3 className="font-serif font-bold text-lg text-stone-900 pb-3 border-b border-[#F3EDE2]">
            Executed Covenants Registry
          </h3>

          <div className="space-y-3">
            {contracts.map((c) => (
              <div
                key={c.contractId}
                className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                      {c.contractNumber}
                    </span>
                    <strong className="text-stone-900 font-bold text-xs">
                      {c.signatoryName} ({c.signatoryRole})
                    </strong>
                  </div>

                  <Badge variant="success" size="xs" withDot>
                    Ratified & Active
                  </Badge>
                </div>

                <p className="text-[11px] text-stone-600 leading-relaxed">
                  {c.keyCovenantsSummary}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-[#E8DFC8]/60 text-[10px] text-stone-400 font-mono">
                  <span>Aadhaar: {c.signatoryAadhaarMasked}</span>
                  <span className="truncate max-w-[220px]">Hash: {c.sha256SignatureHash}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'secrets' && <FormulationTradeSecretVaultView />}

      {isNdaModalOpen && (
        <SpecialistNdaAgreementModal
          isOpen={isNdaModalOpen}
          onClose={() => setIsNdaModalOpen(false)}
          onRatified={(rec) => setContracts([rec, ...contracts])}
        />
      )}
    </div>
  );
};
