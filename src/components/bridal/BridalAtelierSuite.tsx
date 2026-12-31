import React, { useState } from 'react';
import { BridalTimelineTracker } from './BridalTimelineTracker';
import { BridalPartyPackageBuilder } from './BridalPartyPackageBuilder';
import { BridalContractModal } from './BridalContractModal';
import { MASTER_BRIDAL_CONTRACTS } from '../../data/bridalData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Sparkles,
  Calendar,
  Users,
  FileCheck,
  HeartHandshake,
  Crown,
  Eye,
  ShieldCheck,
  Plus
} from 'lucide-react';

export const BridalAtelierSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'party_builder' | 'contracts'>('timeline');
  const [selectedContract, setSelectedContract] = useState<any>(MASTER_BRIDAL_CONTRACTS[0]);
  const [isContractModalOpen, setIsContractModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Top Suite Hero Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#5B1327] via-[#8C2D4A] to-[#A43B5C] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Crown className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Haute Couture Bridal Atelier
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Bridal & Wedding Entourage Concierge
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            End-to-end wedding beauty management across all 5 Bengaluru sanctuaries. 60-day dermal conditioning, multi-guest entourage styling, private luxury suites, and milestone payment schedules.
          </p>
        </div>

        {/* Suite KPI Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center shrink-0">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-200 font-bold block">
              Active Brides
            </span>
            <strong className="font-serif text-xl font-bold text-white block">14</strong>
            <span className="text-[9px] text-emerald-300 font-medium">In Journey</span>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-200 font-bold block">
              Entourage Coordinated
            </span>
            <strong className="font-serif text-xl font-bold text-[#D4AF37] block">62</strong>
            <span className="text-[9px] text-stone-200 font-medium">Guests</span>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-200 font-bold block">
              Advance Collected
            </span>
            <strong className="font-serif text-xl font-bold text-white block">{formatINR(1248000)}</strong>
            <span className="text-[9px] text-emerald-300 font-medium">Token + Trials</span>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-200 font-bold block">
              Muhurthams This Month
            </span>
            <strong className="font-serif text-xl font-bold text-[#D4AF37] block">4</strong>
            <span className="text-[9px] text-stone-200 font-medium">D-Days Scheduled</span>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 overflow-x-auto text-xs">
        {[
          { id: 'timeline', label: 'Bridal Journey & Countdown Timeline (D-60 to D-Day)', icon: Calendar },
          { id: 'party_builder', label: 'Entourage Package & Multi-Guest Builder', icon: Users },
          { id: 'contracts', label: `Executed Bridal Contracts (${MASTER_BRIDAL_CONTRACTS.length})`, icon: FileCheck },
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

      {/* Tab 1: Bridal Timeline */}
      {activeTab === 'timeline' && <BridalTimelineTracker />}

      {/* Tab 2: Party Builder */}
      {activeTab === 'party_builder' && (
        <BridalPartyPackageBuilder
          onGenerateContractProposal={() => {
            setActiveTab('contracts');
          }}
        />
      )}

      {/* Tab 3: Executed Contracts */}
      {activeTab === 'contracts' && (
        <div className="space-y-4 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-[#F3EDE2]">
            <div>
              <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#8C2D4A]" />
                Formal Bridal Service Contracts & Payment Ledgers
              </h3>
              <p className="text-stone-500 mt-0.5">
                Executed agreements with advance deposit tranches, venue specifications, and specialist rosters.
              </p>
            </div>

            <Button
              variant="gold"
              size="sm"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={() => setActiveTab('party_builder')}
            >
              Draft New Contract
            </Button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#E8DFC8]">
            <table className="w-full text-left">
              <thead className="bg-[#FAF7F2] text-stone-700 font-serif border-b border-[#E8DFC8]">
                <tr>
                  <th className="p-3">Contract No.</th>
                  <th className="p-3">Patron (Bride & Groom)</th>
                  <th className="p-3">Wedding Date & Muhurtham</th>
                  <th className="p-3">Venue</th>
                  <th className="p-3">Lead Couturier</th>
                  <th className="p-3 text-right">Contract Value</th>
                  <th className="p-3 text-center">Payment Status</th>
                  <th className="p-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EDE2]">
                {MASTER_BRIDAL_CONTRACTS.map((ctr) => (
                  <tr key={ctr.id} className="hover:bg-stone-50/50">
                    <td className="p-3 font-mono font-bold text-[#8C2D4A]">
                      {ctr.contractNumber}
                    </td>

                    <td className="p-3">
                      <strong className="text-stone-900 block">{ctr.brideName}</strong>
                      <span className="text-[10px] text-stone-400 block font-sans">
                        Weds {ctr.groomName} ({ctr.totalGuestsCount} Guests)
                      </span>
                    </td>

                    <td className="p-3">
                      <span className="text-stone-800 font-bold block">{ctr.weddingDate}</span>
                      <span className="text-[10px] text-stone-500 block">{ctr.muhurthamTime}</span>
                    </td>

                    <td className="p-3 text-stone-600 text-[11px] max-w-[180px] truncate">
                      {ctr.venueName}
                    </td>

                    <td className="p-3 text-stone-700">
                      {ctr.leadMakeupArtistName}
                    </td>

                    <td className="p-3 text-right font-mono font-bold text-stone-900">
                      {formatINR(ctr.pricingSummary.grandTotalINR)}
                    </td>

                    <td className="p-3 text-center">
                      <Badge
                        variant={ctr.paymentSchedule.paymentStatus === 'fully_settled' ? 'success' : 'warning'}
                        size="xs"
                        withDot
                      >
                        {ctr.paymentSchedule.paymentStatus === 'fully_settled' ? 'Settled' : 'Partially Paid'}
                      </Badge>
                    </td>

                    <td className="p-3 text-center">
                      <Button
                        variant="outline"
                        size="xs"
                        leftIcon={<Eye className="w-3.5 h-3.5" />}
                        onClick={() => {
                          setSelectedContract(ctr);
                          setIsContractModalOpen(true);
                        }}
                      >
                        View Contract
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Contract Detail Modal */}
      {selectedContract && (
        <BridalContractModal
          isOpen={isContractModalOpen}
          onClose={() => setIsContractModalOpen(false)}
          contract={selectedContract}
          onApproveContract={(id) => {
            alert(`Contract #${id} counter-signed successfully!`);
          }}
        />
      )}
    </div>
  );
};
