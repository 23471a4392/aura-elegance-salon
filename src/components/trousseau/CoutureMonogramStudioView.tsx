import React, { useState } from 'react';
import { SAMPLE_MONOGRAM_ORDERS, MonogrammedGarmentOrder } from '../../data/trousseauData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Sparkles,
  Scissors,
  CheckCircle2,
  Clock,
  Package,
  Heart,
  Plus
} from 'lucide-react';

export interface CoutureMonogramStudioViewProps {
  onOpenNewSteamingTicket?: () => void;
}

export const CoutureMonogramStudioView: React.FC<CoutureMonogramStudioViewProps> = ({
  onOpenNewSteamingTicket,
}) => {
  const [orders, setOrders] = useState<MonogrammedGarmentOrder[]>(SAMPLE_MONOGRAM_ORDERS);
  const [selectedOrder, setSelectedOrder] = useState<MonogrammedGarmentOrder>(orders[0]);

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#8C2D4A]" />
              Haute Bridal Silk Monogram & Trousseau Embroidery Atelier
            </h3>
            <Badge variant="gold" size="xs">
              24K Gold Bullion Wire
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Personalized hand-embroidery on mulberry silk kimonos, cashmere wraps, and archival trousseau preservation chests.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={onOpenNewSteamingTicket}
        >
          Queue Garment Steaming
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Orders List */}
        <div className="space-y-3">
          <span className="font-serif font-bold text-sm text-stone-900 block">
            Active Monogramming Orders
          </span>

          <div className="space-y-2.5">
            {orders.map((order) => {
              const isSelected = selectedOrder.orderId === order.orderId;

              return (
                <div
                  key={order.orderId}
                  onClick={() => setSelectedOrder(order)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                    isSelected
                      ? 'bg-[#FAF7F2] border-[#8C2D4A] ring-1 ring-[#8C2D4A] shadow-xs'
                      : 'bg-white border-[#E8DFC8] hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-[#8C2D4A]">
                      {order.orderCode}
                    </span>
                    <Badge
                      variant={order.status === 'steamed_boxed_ready' ? 'success' : 'purple'}
                      size="xs"
                    >
                      {order.status === 'steamed_boxed_ready'
                        ? 'Boxed & Ready'
                        : order.status === 'embroidering_frame'
                        ? 'Embroidering'
                        : 'Designing Stencil'}
                    </Badge>
                  </div>

                  <strong className="text-stone-900 block font-bold text-xs">
                    {order.clientName} — {order.garmentType}
                  </strong>
                  <p className="text-[11px] text-stone-500">
                    Thread: <strong>{order.embroideryThreadType}</strong> • Wedding: {order.weddingDateFormatted}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Visual Swatch Mockup */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-[#2D161F] to-[#12090D] text-white space-y-6 shadow-xl border border-white/10 text-center">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37] block">
            Live Embroidery Monogram Stencil Preview
          </span>

          {/* Silk Swatch Badge */}
          <div className="w-44 h-44 mx-auto rounded-full bg-gradient-to-br from-[#8C2D4A] to-[#451423] p-1 flex items-center justify-center shadow-2xl border-2 border-[#D4AF37]/50 relative">
            <div className="w-full h-full rounded-full border border-dashed border-[#D4AF37]/40 flex flex-col items-center justify-center space-y-1">
              <span className="font-serif font-bold text-3xl tracking-widest text-[#D4AF37] drop-shadow-md">
                {selectedOrder.monogramInitials}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-amber-200">
                {selectedOrder.weddingDateFormatted}
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <strong className="font-serif text-base text-white block">
              {selectedOrder.garmentType}
            </strong>
            <p className="text-[11px] text-stone-300">
              Artisan: <strong>{selectedOrder.assignedArtisan}</strong>
            </p>
            <span className="text-[10px] text-[#D4AF37] font-medium block">
              Thread: {selectedOrder.embroideryThreadType}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
