import React, { useState } from 'react';
import { BaristaOrderTicket, SAMPLE_BARISTA_TICKETS } from '../../data/pantryMenuData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Coffee,
  Clock,
  CheckCircle2,
  Send,
  Sparkles,
  Activity,
  CupSoda
} from 'lucide-react';

export const BaristaDispatchQueueView: React.FC = () => {
  const [tickets, setTickets] = useState<BaristaOrderTicket[]>(SAMPLE_BARISTA_TICKETS);

  const handleUpdateStatus = (id: string, newStatus: BaristaOrderTicket['status']) => {
    setTickets(
      tickets.map((t) => (t.id === id ? { ...t, status: newStatus } : t))
    );
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Coffee className="w-5 h-5 text-[#8C2D4A]" />
              Live Barista Order Queue & Station Dispatch Console
            </h3>
            <Badge variant="gold" size="xs">
              Artisanal Pantry
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Real-time drink preparation pipeline for salon chairs, laser chambers, and bridal suites.
          </p>
        </div>

        {/* Machine Telemetry Tile */}
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-stone-900 text-white flex items-center gap-3">
            <div className="space-y-0.5 text-center">
              <span className="text-[9px] uppercase font-bold text-stone-400 block">Water TDS</span>
              <span className="font-mono font-bold text-emerald-400 text-xs">72 PPM</span>
            </div>
            <div className="h-6 w-px bg-stone-700" />
            <div className="space-y-0.5 text-center">
              <span className="text-[9px] uppercase font-bold text-stone-400 block">Pump Pressure</span>
              <span className="font-mono font-bold text-[#D4AF37] text-xs">9.2 Bar</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tickets List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-3 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-sm text-[#8C2D4A]">
                  {ticket.ticketNumber}
                </span>
                <strong className="text-stone-900 text-xs font-bold">
                  {ticket.customerName}
                </strong>
              </div>

              <Badge
                variant={
                  ticket.status === 'delivered'
                    ? 'success'
                    : ticket.status === 'dispatched_to_chair'
                    ? 'warning'
                    : 'purple'
                }
                size="xs"
                withDot
              >
                {ticket.status === 'delivered'
                  ? 'Delivered'
                  : ticket.status === 'dispatched_to_chair'
                  ? 'En Route to Chair'
                  : 'Brewing...'}
              </Badge>
            </div>

            <div className="p-3 rounded-xl bg-white border border-[#E8DFC8] space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className="text-stone-500">Destination:</span>
                <strong className="text-[#8C2D4A] font-bold">{ticket.deliveryLocation}</strong>
              </div>

              {ticket.items.map((item, idx) => (
                <div key={idx} className="space-y-0.5 pt-1 border-t border-stone-100">
                  <strong className="text-stone-900 block text-xs">{item.beverageName}</strong>
                  <p className="text-[10px] text-stone-500 italic">"{item.customization}"</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-[10px] text-stone-400 font-mono">
                Ordered: {new Date(ticket.orderedAt).toLocaleTimeString()} • Barista: {ticket.baristaName}
              </span>

              <div className="flex items-center gap-1.5">
                {ticket.status === 'brewing' && (
                  <Button
                    variant="gold"
                    size="xs"
                    leftIcon={<Send className="w-3 h-3" />}
                    onClick={() => handleUpdateStatus(ticket.id, 'dispatched_to_chair')}
                  >
                    Dispatch to Chair
                  </Button>
                )}

                {ticket.status === 'dispatched_to_chair' && (
                  <Button
                    variant="primary"
                    size="xs"
                    leftIcon={<CheckCircle2 className="w-3 h-3" />}
                    onClick={() => handleUpdateStatus(ticket.id, 'delivered')}
                  >
                    Mark Served
                  </Button>
                )}

                {ticket.status === 'delivered' && (
                  <span className="text-emerald-700 font-bold text-xs flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Served
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
