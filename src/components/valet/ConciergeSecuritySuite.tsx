import React, { useState } from 'react';
import { ValetLockerManagerView } from './ValetLockerManagerView';
import { JewelleryVaultDepositModal } from './JewelleryVaultDepositModal';
import { SAMPLE_JEWELLERY_DEPOSITS, JewelleryDepositRecord } from '../../data/valetVaultData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  ShieldCheck,
  Lock,
  Car,
  Gem,
  KeyRound,
  FileCheck
} from 'lucide-react';

export const ConciergeSecuritySuite: React.FC = () => {
  const [isVaultModalOpen, setIsVaultModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'lockers' | 'vaults'>('lockers');
  const [deposits, setDeposits] = useState<JewelleryDepositRecord[]>(SAMPLE_JEWELLERY_DEPOSITS);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#272124] to-[#452834] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Lock className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              VIP Concierge Custody & Security
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Wardrobe Lockers, Valet & Jewellery Vault
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Bank-grade biometric digital wardrobe lockers, dual-witness bridal jewellery safe deposit vaults, portico valet parking custody, and 60kW EV fast chargers.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center shrink-0">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Vault Underwriting
            </span>
            <strong className="font-serif text-xl font-bold text-[#D4AF37] block">₹50M</strong>
            <span className="text-[9px] text-stone-200 font-medium">Lloyds Insured</span>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Locker Count
            </span>
            <strong className="font-serif text-xl font-bold text-white block">24 Units</strong>
            <span className="text-[9px] text-emerald-300 font-medium">OTP Secured</span>
          </div>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 overflow-x-auto text-xs">
        {[
          { id: 'lockers', label: 'Electronic Lockers & Valet Parking Hub', icon: Lock },
          { id: 'vaults', label: 'Bridal Jewellery Vault Deposit Dossiers', icon: Gem },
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

      {activeTab === 'lockers' && (
        <ValetLockerManagerView onOpenVaultModal={() => setIsVaultModalOpen(true)} />
      )}

      {activeTab === 'vaults' && (
        <div className="p-6 rounded-2xl bg-white border border-[#E8DFC8] space-y-4 text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-[#F3EDE2]">
            <div>
              <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
                <Gem className="w-4 h-4 text-[#8C2D4A]" />
                Bridal Jewellery Safety Deposit Vault Records
              </h3>
              <p className="text-stone-500 mt-0.5">
                Fireproof Class 350-4hr heavy safe compartment records with dual-custody witness sign-offs.
              </p>
            </div>
            <Button
              variant="gold"
              size="sm"
              leftIcon={<ShieldCheck className="w-4 h-4" />}
              onClick={() => setIsVaultModalOpen(true)}
            >
              Issue Vault Deposit Receipt
            </Button>
          </div>

          <div className="space-y-3">
            {deposits.map((dep) => (
              <div
                key={dep.id}
                className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-[#8C2D4A]">{dep.receiptNumber}</span>
                    <strong className="text-stone-900 font-bold">{dep.customerName}</strong>
                    <Badge variant="gold" size="xs">Locker {dep.lockerNumber}</Badge>
                    <Badge variant="success" size="xs" withDot>Safely Vaulted</Badge>
                  </div>

                  <p className="text-stone-700 text-xs">
                    Items: <strong>{dep.itemDescriptions.join(' • ')}</strong>
                  </p>

                  <p className="text-[10px] text-stone-400">
                    Dual Witnesses: {dep.dualWitnessStaff1} & {dep.dualWitnessStaff2} • Deposited: {new Date(dep.depositedAt).toLocaleString()}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[10px] text-stone-400 block uppercase font-bold">Insurance Value</span>
                  <span className="font-mono font-bold text-base text-[#8C2D4A]">
                    {formatINR(dep.estimatedInsuranceValueINR)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {isVaultModalOpen && (
        <JewelleryVaultDepositModal
          isOpen={isVaultModalOpen}
          onClose={() => setIsVaultModalOpen(false)}
          onDepositComplete={(rec) => setDeposits([rec, ...deposits])}
        />
      )}
    </div>
  );
};
