import React, { useState } from 'react';
import { SAMPLE_DIGITAL_PASSES, DigitalPassMetadata } from '../../data/digitalWalletData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Crown,
  Sparkles,
  Wifi,
  QrCode,
  CheckCircle2,
  Share2,
  Smartphone,
  ShieldCheck
} from 'lucide-react';

export interface MetallicNfcPassVisualizerProps {
  pass?: DigitalPassMetadata;
  onOpenPassbookModal?: () => void;
}

export const MetallicNfcPassVisualizer: React.FC<MetallicNfcPassVisualizerProps> = ({
  pass = SAMPLE_DIGITAL_PASSES[0],
  onOpenPassbookModal,
}) => {
  const [isNfcTapped, setIsNfcTapped] = useState(false);

  const handleSimulateTap = () => {
    setIsNfcTapped(true);
    setTimeout(() => {
      alert(`NFC Handshake Verified (UID: ${pass.nfcUidHex})! Welcome to Aura Sanctuary, ${pass.holderName}. Master Chair #3 allocated.`);
      setIsNfcTapped(false);
    }, 800);
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Crown className="w-5 h-5 text-[#8C2D4A]" />
              Digital Metallic VIP Membership Card & NFC Pass
            </h3>
            <Badge variant="gold" size="xs">
              Mifare DESFire EV3
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Contactless NFC tap check-in, dynamic privilege verification, and smartphone Apple Wallet integration.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<Smartphone className="w-4 h-4" />}
          onClick={onOpenPassbookModal}
        >
          Add to Apple / Google Wallet
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Metallic 3D Card Cardboard */}
        <div className="relative group">
          <div className="p-7 rounded-3xl bg-gradient-to-br from-[#1C1619] via-[#3B1924] to-[#120D10] text-white shadow-2xl border-2 border-[#D4AF37]/60 relative overflow-hidden space-y-6">
            {/* Holographic Sheen */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-amber-200/10 to-transparent pointer-events-none" />

            {/* Top Row */}
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-2">
                <Crown className="w-6 h-6 text-[#D4AF37]" />
                <span className="font-serif tracking-widest text-xs uppercase font-bold text-[#D4AF37]">
                  Aura Elegance Sanctuaries
                </span>
              </div>

              <div className="flex items-center gap-1.5 font-mono text-[10px] text-stone-300">
                <Wifi className="w-4 h-4 text-[#D4AF37] rotate-90" />
                <span>NFC Active</span>
              </div>
            </div>

            {/* Card Holder & Tier */}
            <div className="space-y-1 relative z-10 pt-4">
              <span className="text-[10px] uppercase tracking-wider text-amber-200 font-bold block">
                {pass.metalTier}
              </span>
              <h2 className="font-serif text-2xl font-bold tracking-wide text-white">
                {pass.holderName}
              </h2>
              <span className="font-mono text-xs text-stone-400 block tracking-widest">
                {pass.passSerialNumber}
              </span>
            </div>

            {/* Bottom Row */}
            <div className="flex items-end justify-between relative z-10 pt-2 border-t border-white/10">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-stone-400 block">Aura Coins</span>
                <span className="font-mono text-xl font-bold text-[#D4AF37]">
                  {pass.pointsBalance.toLocaleString()} ₳
                </span>
              </div>

              <div className="text-right">
                <span className="text-[9px] uppercase tracking-wider text-stone-400 block">Valid Thru</span>
                <span className="font-mono text-xs text-stone-300">
                  {pass.expirationDate}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Card Privileges & NFC Handshake Simulator */}
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-3">
            <span className="font-serif font-bold text-sm text-stone-900 block">
              Active Tier Perks & Privileges
            </span>

            <div className="space-y-2 text-[11px] text-stone-700">
              {pass.activePassPerks.map((perk, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-stone-900 text-white space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-serif font-bold text-sm text-[#D4AF37] flex items-center gap-1.5">
                <Wifi className="w-4 h-4" />
                Contactless Front Desk Handshake
              </span>
              <span className="font-mono text-[10px] text-stone-400">UID: {pass.nfcUidHex}</span>
            </div>

            <p className="text-[11px] text-stone-300">
              Touch phone or physical titanium membership card to any Aura front desk terminal to instantly check in and verify valid perks.
            </p>

            <Button
              variant="gold"
              size="sm"
              className="w-full font-bold"
              leftIcon={<Wifi className="w-4 h-4" />}
              onClick={handleSimulateTap}
            >
              {isNfcTapped ? 'Processing Handshake...' : 'Simulate Terminal NFC Tap Check-In'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
