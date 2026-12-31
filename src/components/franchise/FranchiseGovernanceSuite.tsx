import React, { useState } from 'react';
import { FranchiseRoyaltyLedgerView } from './FranchiseRoyaltyLedgerView';
import { CapexOpexAmortizationConsole } from './CapexOpexAmortizationConsole';
import { MysteryGuestQualityAuditModal } from './MysteryGuestQualityAuditModal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Building2,
  Percent,
  TrendingDown,
  Award,
  ShieldCheck,
  FileCheck
} from 'lucide-react';

export const FranchiseGovernanceSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'royalties' | 'capex'>('royalties');
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#1F2733] to-[#2B3A4E] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Building2 className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Multi-Branch Franchise Governance & Audit
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Franchise Royalties, CAPEX & Mystery Audit Suite
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Corporate oversight across 5 Bengaluru sanctuary hubs. 7.5% monthly gross turnover royalty settlements, straight-line equipment depreciation schedules, and 100-point unannounced mystery guest audits.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="gold"
            size="md"
            leftIcon={<Award className="w-4 h-4" />}
            onClick={() => setIsAuditModalOpen(true)}
          >
            View Latest Mystery Audit
          </Button>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 overflow-x-auto text-xs">
        {[
          { id: 'royalties', label: 'Monthly Royalty & Brand Fund Settlement', icon: Percent },
          { id: 'capex', label: 'CAPEX Assets & Straight-Line Amortization', icon: TrendingDown },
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

      {activeTab === 'royalties' && <FranchiseRoyaltyLedgerView />}
      {activeTab === 'capex' && <CapexOpexAmortizationConsole />}

      {isAuditModalOpen && (
        <MysteryGuestQualityAuditModal
          isOpen={isAuditModalOpen}
          onClose={() => setIsAuditModalOpen(false)}
        />
      )}
    </div>
  );
};
