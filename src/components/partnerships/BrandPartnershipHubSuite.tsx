import React, { useState } from 'react';
import { BrandPartnershipContractView } from './BrandPartnershipContractView';
import { ConsignmentRestockOrderModal } from './ConsignmentRestockOrderModal';
import { SAMPLE_CONSIGNMENT_DISPATCHES, ConsignmentDispatchBatch } from '../../data/brandPartnershipData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Globe2,
  Package,
  Truck,
  CheckCircle2,
  TrendingUp,
  Plus
} from 'lucide-react';

export const BrandPartnershipHubSuite: React.FC = () => {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [dispatches, setDispatches] = useState<ConsignmentDispatchBatch[]>(SAMPLE_CONSIGNMENT_DISPATCHES);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#1E293B] to-[#0F172A] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Globe2 className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Global Cosmetic Brands & Consignment
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Direct Brand Distribution & Consignment Hub
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Exclusive tier-1 flagship agreements with Kérastase Paris, L'Oréal Professionnel, and Dyson Pro. Annual turnover rebates, direct cold-chain restocks, and official brand education quotas.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="gold"
            size="md"
            leftIcon={<Truck className="w-4 h-4" />}
            onClick={() => setIsOrderModalOpen(true)}
          >
            Direct Consignment PO
          </Button>
        </div>
      </div>

      <BrandPartnershipContractView
        onOpenRestockModal={() => setIsOrderModalOpen(true)}
      />

      {/* Dispatches Ledger */}
      <div className="p-6 rounded-2xl bg-white border border-[#E8DFC8] space-y-4 text-xs">
        <h3 className="font-serif font-bold text-lg text-stone-900 pb-3 border-b border-[#F3EDE2]">
          Active Inbound Brand Consignment Shipments
        </h3>

        <div className="space-y-3">
          {dispatches.map((item) => (
            <div
              key={item.orderId}
              className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                    {item.orderCode}
                  </span>
                  <strong className="text-stone-900 text-xs font-serif font-bold">
                    {item.brandName}
                  </strong>
                  <Badge variant="purple" size="xs">
                    {item.destinedBranch}
                  </Badge>
                </div>
                <p className="text-[11px] text-stone-500">
                  Shipped via: {item.dispatchedVia}
                </p>
              </div>

              <div className="flex items-center gap-4 text-right shrink-0">
                <div>
                  <span className="text-[9px] uppercase font-bold text-stone-400 block">Total Net Invoice</span>
                  <strong className="font-mono text-sm text-[#8C2D4A] font-bold">
                    {formatINR(item.totalInvoiceINR)}
                  </strong>
                </div>

                <Badge variant={item.dispatchStatus === 'en_route' ? 'warning' : 'success'} size="xs" withDot>
                  {item.dispatchStatus === 'en_route' ? 'Cold-Chain En Route' : 'Delivered & Stocked'}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isOrderModalOpen && (
        <ConsignmentRestockOrderModal
          isOpen={isOrderModalOpen}
          onClose={() => setIsOrderModalOpen(false)}
          onOrderPlaced={(order) => setDispatches([order, ...dispatches])}
        />
      )}
    </div>
  );
};
