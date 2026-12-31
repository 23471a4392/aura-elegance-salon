import React, { useState } from 'react';
import { MobileVanityFleetManagerView } from './MobileVanityFleetManagerView';
import { DestinationWeddingDispatchModal } from './DestinationWeddingDispatchModal';
import { SAMPLE_DESTINATION_WEDDINGS } from '../../data/fleetData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Truck,
  Crown,
  MapPin,
  Calendar,
  Sparkles,
  Plus
} from 'lucide-react';

export const VanityFleetLogisticsSuite: React.FC = () => {
  const [isContractModalOpen, setIsContractModalOpen] = useState(false);
  const [contracts, setContracts] = useState(SAMPLE_DESTINATION_WEDDINGS);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#271E2D] to-[#452752] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Truck className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Mobile Luxury Lounges & Outstation Palaces
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Bridal Mobile Vanity Fleet & Destination Dispatch
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Mercedes-Benz Sprinter luxury mobile salon trucks equipped with Takara wash suites, and outstation destination wedding dispatch contracts for Udaipur, Jaipur, and Goa.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="gold"
            size="md"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setIsContractModalOpen(true)}
          >
            New Destination Contract
          </Button>
        </div>
      </div>

      <MobileVanityFleetManagerView
        onOpenNewContract={() => setIsContractModalOpen(true)}
      />

      {/* Contracts Ledger */}
      <div className="p-6 rounded-2xl bg-white border border-[#E8DFC8] space-y-4 text-xs">
        <h3 className="font-serif font-bold text-lg text-stone-900 pb-3 border-b border-[#F3EDE2]">
          Active Destination Palace Contracts
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contracts.map((c) => (
            <div
              key={c.id}
              className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                  {c.contractNumber}
                </span>
                <Badge variant="gold" size="xs">
                  {c.dispatchStatus === 'scheduled' ? 'Confirmed & Scheduled' : 'Active On-Site'}
                </Badge>
              </div>

              <strong className="font-serif text-sm text-stone-900 block font-bold">
                {c.clientBrideName}
              </strong>
              <p className="text-stone-600 flex items-center gap-1.5 text-xs">
                <MapPin className="w-3.5 h-3.5 text-[#8C2D4A]" /> {c.destinationLocation}
              </p>

              <div className="flex justify-between items-center text-[11px] pt-2 border-t border-[#E8DFC8]/60">
                <span className="text-stone-500">Dates: {c.datesRange}</span>
                <span className="font-mono font-bold text-[#8C2D4A]">
                  {formatINR(c.contractPackageTotalINR)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isContractModalOpen && (
        <DestinationWeddingDispatchModal
          isOpen={isContractModalOpen}
          onClose={() => setIsContractModalOpen(false)}
          onContractIssued={(rec) => setContracts([rec, ...contracts])}
        />
      )}
    </div>
  );
};
