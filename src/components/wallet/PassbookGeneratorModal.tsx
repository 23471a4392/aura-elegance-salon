import React from 'react';
import { SAMPLE_DIGITAL_PASSES, DigitalPassMetadata } from '../../data/digitalWalletData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Smartphone,
  QrCode,
  Download,
  Share2,
  CheckCircle2,
  Crown
} from 'lucide-react';

export interface PassbookGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  pass?: DigitalPassMetadata;
}

export const PassbookGeneratorModal: React.FC<PassbookGeneratorModalProps> = ({
  isOpen,
  onClose,
  pass = SAMPLE_DIGITAL_PASSES[0],
}) => {
  if (!isOpen) return null;

  const handleDownloadPkpass = () => {
    alert(`Aura_${pass.passSerialNumber}.pkpass generated! Signed with Apple Worldwide Developer Relations Certificate.`);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Apple Wallet & Google Pay Passbook Generator"
      subtitle={`Official Signed Pass • ${pass.holderName}`}
    >
      <div className="space-y-6 text-xs text-stone-800">
        {/* Apple Wallet Passbook Mockup */}
        <div className="max-w-xs mx-auto rounded-3xl bg-gradient-to-b from-[#2E1822] to-black text-white p-5 shadow-2xl border border-white/20 space-y-4 font-sans">
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <Crown className="w-4 h-4 text-[#D4AF37]" />
              <span className="font-serif text-[10px] tracking-widest uppercase font-bold text-[#D4AF37]">
                Aura Elegance
              </span>
            </div>
            <span className="text-[10px] font-bold text-amber-200">
              {pass.metalTier}
            </span>
          </div>

          {/* Member Name */}
          <div className="space-y-0.5 pt-1">
            <span className="text-[9px] uppercase tracking-wider text-stone-400 block">Patron Member</span>
            <strong className="font-serif text-lg text-white block">
              {pass.holderName}
            </strong>
          </div>

          {/* Points & Expiry */}
          <div className="flex justify-between border-t border-white/10 pt-2">
            <div>
              <span className="text-[9px] uppercase tracking-wider text-stone-400 block">Aura Coins</span>
              <strong className="font-mono text-sm text-[#D4AF37]">
                {pass.pointsBalance} ₳
              </strong>
            </div>

            <div className="text-right">
              <span className="text-[9px] uppercase tracking-wider text-stone-400 block">Expiration</span>
              <span className="font-mono text-xs text-stone-300">
                {pass.expirationDate}
              </span>
            </div>
          </div>

          {/* Simulated 2D Aztec Barcode */}
          <div className="p-3 bg-white rounded-xl text-stone-900 text-center space-y-1">
            <div className="flex justify-center">
              <QrCode className="w-20 h-20 text-stone-900" />
            </div>
            <span className="font-mono text-[9px] text-stone-500 tracking-widest block font-bold">
              {pass.passSerialNumber}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <Button
            variant="primary"
            size="md"
            className="w-full font-bold"
            leftIcon={<Smartphone className="w-4 h-4" />}
            onClick={handleDownloadPkpass}
          >
            Add to Apple Wallet (.pkpass)
          </Button>

          <Button
            variant="outline"
            size="md"
            className="w-full font-bold"
            leftIcon={<Download className="w-4 h-4" />}
            onClick={handleDownloadPkpass}
          >
            Save to Google Pay Wallet
          </Button>
        </div>
      </div>
    </Modal>
  );
};
