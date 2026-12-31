import React, { useState } from 'react';
import { ConsignmentDispatchBatch } from '../../data/brandPartnershipData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Package,
  Truck,
  CheckCircle2,
  FileCheck,
  Globe2
} from 'lucide-react';

export interface ConsignmentRestockOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderPlaced?: (order: ConsignmentDispatchBatch) => void;
}

export const ConsignmentRestockOrderModal: React.FC<ConsignmentRestockOrderModalProps> = ({
  isOpen,
  onClose,
  onOrderPlaced,
}) => {
  const [brand, setBrand] = useState('Kérastase Paris');
  const [branch, setBranch] = useState('Indiranagar 100ft Flagship');
  const [unitsFusio, setUnitsFusio] = useState<number>(40);
  const [unitsMasque, setUnitsMasque] = useState<number>(25);

  if (!isOpen) return null;

  const totalInvoice = unitsFusio * 4200 + unitsMasque * 6500;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: ConsignmentDispatchBatch = {
      orderId: `cns-${Date.now()}`,
      orderCode: `CNS-KER-2026-0${Math.floor(10 + Math.random() * 90)}`,
      brandName: brand,
      destinedBranch: branch,
      itemizedSkus: [
        {
          productName: 'Kérastase Fusio-Dose Concentré Nutritive (10x12ml)',
          unitsShipped: Number(unitsFusio),
          unitInvoiceCostINR: 4200,
        },
        {
          productName: 'Chronologiste Masque Régénérant 500ml Backbar',
          unitsShipped: Number(unitsMasque),
          unitInvoiceCostINR: 6500,
        },
      ],
      totalInvoiceINR: totalInvoice,
      dispatchedVia: 'Bluedart Air Express (Temp Controlled 20°C)',
      dispatchStatus: 'en_route',
    };

    onOrderPlaced?.(record);
    alert(`Consignment Order #${record.orderCode} placed directly with ${brand}! Estimated delivery: 48 Hours.`);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title="Direct Brand Consignment Replenishment Order"
      subtitle="Exclusive B2B Flagship Backbar Purchase with Tier-1 Rebate Credit"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs text-stone-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Global Cosmetic Partner *
            </label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-medium"
            >
              <option value="Kérastase Paris">Kérastase Paris</option>
              <option value="L'Oréal Professionnel Paris">L'Oréal Professionnel Paris</option>
              <option value="Dyson Professional">Dyson Professional</option>
              <option value="Balmain Paris Hair Couture">Balmain Paris Hair Couture</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Destination Sanctuary Hub *
            </label>
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-medium"
            >
              <option value="Indiranagar 100ft Flagship">Indiranagar 100ft Flagship</option>
              <option value="Lavelle Road Sanctuary">Lavelle Road Sanctuary</option>
              <option value="Whitefield Prestige Club">Whitefield Prestige Club</option>
              <option value="Sadashivanagar Royal Villa">Sadashivanagar Royal Villa</option>
            </select>
          </div>
        </div>

        {/* Itemized SKUs */}
        <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-3">
          <span className="font-bold text-stone-800 text-xs block">
            Select Backbar Consignment SKUs:
          </span>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <strong className="text-stone-900 block text-xs">Kérastase Fusio-Dose Nutritive (Box of 10)</strong>
                <span className="text-[10px] text-stone-400 font-mono">Invoice: ₹4,200 / box</span>
              </div>
              <input
                type="number"
                min="0"
                value={unitsFusio}
                onChange={(e) => setUnitsFusio(Number(e.target.value))}
                className="w-20 px-2 py-1 rounded border border-[#E8DFC8] bg-white text-center font-mono font-bold"
              />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-stone-200">
              <div>
                <strong className="text-stone-900 block text-xs">Chronologiste Masque Régénérant 500ml Backbar</strong>
                <span className="text-[10px] text-stone-400 font-mono">Invoice: ₹6,500 / tub</span>
              </div>
              <input
                type="number"
                min="0"
                value={unitsMasque}
                onChange={(e) => setUnitsMasque(Number(e.target.value))}
                className="w-20 px-2 py-1 rounded border border-[#E8DFC8] bg-white text-center font-mono font-bold"
              />
            </div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-stone-900 text-white flex items-center justify-between">
          <span className="text-stone-300 text-xs">Total Consignment Net Invoice:</span>
          <strong className="font-mono text-base font-bold text-[#D4AF37]">
            {formatINR(totalInvoice)}
          </strong>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
          <Button variant="ghost" size="sm" type="button" onClick={onClose}>
            Cancel
          </Button>

          <Button variant="primary" size="sm" type="submit" leftIcon={<Truck className="w-4 h-4" />}>
            Transmit Consignment PO
          </Button>
        </div>
      </form>
    </Modal>
  );
};
