import React, { useState } from 'react';
import { JewelleryDepositRecord } from '../../data/valetVaultData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  ShieldCheck,
  Gem,
  Lock,
  FileCheck,
  Printer,
  Users,
  AlertTriangle,
  KeyRound
} from 'lucide-react';

export interface JewelleryVaultDepositModalProps {
  isOpen: boolean;
  onClose: () => void;
  customerName?: string;
  lockerNumber?: string;
  onDepositComplete?: (record: JewelleryDepositRecord) => void;
}

export const JewelleryVaultDepositModal: React.FC<JewelleryVaultDepositModalProps> = ({
  isOpen,
  onClose,
  customerName = 'Ananya Reddy',
  lockerNumber = 'LCK-01',
  onDepositComplete,
}) => {
  const [itemsText, setItemsText] = useState(
    '22K Gold Polki Choker with Emeralds, Platinum Diamond Solitaire (1.8 Carat), Cartier Panthère Watch'
  );
  const [valuation, setValuation] = useState<number>(1250000);
  const [witness1, setWitness1] = useState('Pooja Sharma (Lead Concierge)');
  const [witness2, setWitness2] = useState('Rajesh Kumar (Operations Director)');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: JewelleryDepositRecord = {
      id: `jwl-${Date.now()}`,
      receiptNumber: `JWL-VAULT-2026-0${Math.floor(10 + Math.random() * 90)}`,
      customerId: 'cust-current',
      customerName,
      lockerNumber,
      itemDescriptions: itemsText.split(',').map((s) => s.trim()).filter(Boolean),
      estimatedInsuranceValueINR: Number(valuation),
      dualWitnessStaff1: witness1,
      dualWitnessStaff2: witness2,
      depositedAt: new Date().toISOString(),
      status: 'safely_vaulted',
    };

    onDepositComplete?.(record);
    alert(`Jewellery deposit certificate #${record.receiptNumber} issued! Vault compartment secured.`);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title="High-Value Bridal Jewellery Vault Deposit Certificate"
      subtitle={`Dual-Custody Fireproof Vault Compartment • Patron: ${customerName}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs text-stone-800">
        <div className="p-3 rounded-xl bg-stone-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#D4AF37]" />
            <span className="font-serif font-bold text-sm text-[#D4AF37]">
              Locker Compartment: {lockerNumber} (Biometric Dual-Key Secured)
            </span>
          </div>
          <Badge variant="gold" size="xs">
            Insured Transit
          </Badge>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Itemized Jewellery Inventory (Separated by commas) *
            </label>
            <textarea
              rows={3}
              required
              value={itemsText}
              onChange={(e) => setItemsText(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Estimated Insurance Valuation (INR) *
            </label>
            <input
              type="number"
              required
              value={valuation}
              onChange={(e) => setValuation(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-[#FAF7F2] font-mono font-bold text-sm text-[#8C2D4A]"
            />
            <span className="text-[10px] text-stone-400">
              Underwritten by Sanctuary Comprehensive Fidelity Insurance Policy.
            </span>
          </div>

          {/* Dual Witness Custody Staff */}
          <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-2">
            <span className="font-bold text-amber-950 text-xs flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-amber-700" />
              Mandatory Dual-Witness Concierge Verification:
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-stone-600 mb-0.5">
                  Witness 1 (Front Desk Lead) *
                </label>
                <input
                  type="text"
                  required
                  value={witness1}
                  onChange={(e) => setWitness1(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-amber-200 bg-white text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-600 mb-0.5">
                  Witness 2 (Operations Lead) *
                </label>
                <input
                  type="text"
                  required
                  value={witness2}
                  onChange={(e) => setWitness2(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-amber-200 bg-white text-xs"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
          <Button
            variant="outline"
            size="sm"
            type="button"
            leftIcon={<Printer className="w-4 h-4" />}
            onClick={() => window.print()}
          >
            Print Receipt
          </Button>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit" leftIcon={<ShieldCheck className="w-4 h-4" />}>
              Vault & Seal Compartment
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};
