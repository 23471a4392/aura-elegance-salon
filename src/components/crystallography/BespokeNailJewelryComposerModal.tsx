import React, { useState } from 'react';
import { BespokeNailCrystalDesign } from '../../data/swarovskiData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Gem,
  Sparkles,
  CheckCircle2,
  Layers,
  Crown
} from 'lucide-react';

export interface BespokeNailJewelryComposerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDesignCreated?: (design: BespokeNailCrystalDesign) => void;
}

export const BespokeNailJewelryComposerModal: React.FC<BespokeNailJewelryComposerModalProps> = ({
  isOpen,
  onClose,
  onDesignCreated,
}) => {
  const [clientName, setClientName] = useState('Ananya Reddy');
  const [ringSize, setRingSize] = useState<number>(14);
  const [nailShape, setNailShape] = useState<BespokeNailCrystalDesign['nailShapeArchitecture']>('Almond Haute Apex');
  const [crystalCount, setCrystalCount] = useState<number>(12);
  const [placement, setPlacement] = useState<'Cuticle Half-Moon' | 'Center Stress Apex' | 'Free-Edge French Gradient'>('Cuticle Half-Moon');

  if (!isOpen) return null;

  const totalTariff = crystalCount * 180 + 1500; // base BIAB + crystal count

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: BespokeNailCrystalDesign = {
      designId: `DSG-CRYS-2026-0${Math.floor(10 + Math.random() * 90)}`,
      clientName,
      ringFingerSizeIndian: ringSize,
      nailShapeArchitecture: nailShape,
      chosenCrystalBouquet: [
        {
          crystalSku: 'SWV-XIR-SS16',
          placementZone: placement,
          count: crystalCount,
        },
      ],
      totalPriceINR: totalTariff,
      masterNailArchitectName: 'Elena Rostova (Master Nail Architect)',
      status: 'resin_cured_active',
    };

    onDesignCreated?.(record);
    alert(`Bespoke Crystallography Design #${record.designId} booked for ${clientName}!`);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title="Bespoke Swarovski Nail Jewelry & Architectural Cluster Studio"
      subtitle="Calibrated micro-setting on BIAB builder gel with 60-second UV hard resin curing"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs text-stone-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Patron Full Name *
            </label>
            <input
              type="text"
              required
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-serif font-bold"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Ring Finger Size (Indian Standard 8 - 22) *
            </label>
            <input
              type="number"
              min="8"
              max="22"
              required
              value={ringSize}
              onChange={(e) => setRingSize(Number(e.target.value))}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-mono font-bold"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Nail Apex Architecture *
            </label>
            <select
              value={nailShape}
              onChange={(e) => setNailShape(e.target.value as any)}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-medium"
            >
              <option value="Almond Haute Apex">Almond Haute Apex</option>
              <option value="Russian Square">Russian Square</option>
              <option value="Ballerina Coffin">Ballerina Coffin</option>
              <option value="Stiletto Couture">Stiletto Couture</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Crystal Placement Zone *
            </label>
            <select
              value={placement}
              onChange={(e) => setPlacement(e.target.value as any)}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-medium"
            >
              <option value="Cuticle Half-Moon">Cuticle Half-Moon Crescent</option>
              <option value="Center Stress Apex">Center Stress Apex Cluster</option>
              <option value="Free-Edge French Gradient">Free-Edge French Shimmer Gradient</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Number of Swarovski XIRIUS Crystals: {crystalCount} stones
          </label>
          <input
            type="range"
            min="4"
            max="30"
            step="2"
            value={crystalCount}
            onChange={(e) => setCrystalCount(Number(e.target.value))}
            className="w-full accent-[#8C2D4A] cursor-pointer"
          />
        </div>

        <div className="p-3.5 rounded-xl bg-stone-900 text-white flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[10px] text-stone-400 block uppercase font-bold">Total Architectural Tariff</span>
            <strong className="font-mono text-base font-bold text-[#D4AF37]">
              {formatINR(totalTariff)}
            </strong>
          </div>
          <Badge variant="gold" size="xs">
            Includes BIAB Apex Cure
          </Badge>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
          <Button variant="ghost" size="sm" type="button" onClick={onClose}>
            Cancel
          </Button>

          <Button variant="primary" size="sm" type="submit" leftIcon={<Gem className="w-4 h-4" />}>
            Ratify Crystal Architecture Order
          </Button>
        </div>
      </form>
    </Modal>
  );
};
