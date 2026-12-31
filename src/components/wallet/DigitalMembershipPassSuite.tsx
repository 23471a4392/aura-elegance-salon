import React, { useState } from 'react';
import { MetallicNfcPassVisualizer } from './MetallicNfcPassVisualizer';
import { PassbookGeneratorModal } from './PassbookGeneratorModal';
import { SAMPLE_DIGITAL_PASSES } from '../../data/digitalWalletData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Crown,
  Smartphone,
  Wifi,
  QrCode,
  Sparkles
} from 'lucide-react';

export const DigitalMembershipPassSuite: React.FC = () => {
  const [isPassbookOpen, setIsPassbookOpen] = useState(false);
  const [selectedPass, setSelectedPass] = useState(SAMPLE_DIGITAL_PASSES[0]);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#311822] to-[#611E31] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Crown className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              VIP Contactless Pass & Digital Wallet
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Metallic NFC Membership Passbook
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Mifare DESFire contactless NFC tap check-in, real-time Aura Coins balance, and official cryptographically signed Apple Wallet & Google Pay passbooks.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="gold"
            size="md"
            leftIcon={<Smartphone className="w-4 h-4" />}
            onClick={() => setIsPassbookOpen(true)}
          >
            Open Smartphone Passbook
          </Button>
        </div>
      </div>

      <MetallicNfcPassVisualizer
        pass={selectedPass}
        onOpenPassbookModal={() => setIsPassbookOpen(true)}
      />

      {isPassbookOpen && (
        <PassbookGeneratorModal
          isOpen={isPassbookOpen}
          onClose={() => setIsPassbookOpen(false)}
          pass={selectedPass}
        />
      )}
    </div>
  );
};
