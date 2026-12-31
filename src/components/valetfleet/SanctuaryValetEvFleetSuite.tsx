import React, { useState } from 'react';
import { EvChargingBayTelemetryView } from './EvChargingBayTelemetryView';
import { ChauffeurDispatchPagingModal } from './ChauffeurDispatchPagingModal';
import { MASTER_CHAUFFEUR_PAGING, ChauffeurPagingTicket } from '../../data/valetFleetData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Car,
  BatteryCharging,
  Zap,
  Bell,
  Clock,
  CheckCircle2
} from 'lucide-react';

export const SanctuaryValetEvFleetSuite: React.FC = () => {
  const [isPagingModalOpen, setIsPagingModalOpen] = useState(false);
  const [pagingTickets, setPagingTickets] = useState<ChauffeurPagingTicket[]>(MASTER_CHAUFFEUR_PAGING);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#1C2C36] to-[#25424D] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Car className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              VIP Valet & Sustainable Mobility
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Sanctuary Valet EV Rapid Charging & Chauffeur Hub
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            ABB Terra 60kW DC rapid EV charging for patron Porsche Taycan and Mercedes EQS vehicles, with curbside chauffeur dispatch paging 10 minutes prior to service completion.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="gold"
            size="md"
            leftIcon={<Bell className="w-4 h-4" />}
            onClick={() => setIsPagingModalOpen(true)}
          >
            Page Patron Chauffeur
          </Button>
        </div>
      </div>

      <EvChargingBayTelemetryView
        onOpenChauffeurModal={() => setIsPagingModalOpen(true)}
      />

      {/* Chauffeur Paging History */}
      <div className="p-6 rounded-2xl bg-white border border-[#E8DFC8] space-y-4 text-xs">
        <h3 className="font-serif font-bold text-lg text-stone-900 pb-3 border-b border-[#F3EDE2]">
          Active Curbside Chauffeur Dispatches
        </h3>

        <div className="space-y-3">
          {pagingTickets.map((t) => (
            <div
              key={t.ticketId}
              className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                    {t.ticketId}
                  </span>
                  <strong className="text-stone-900 text-xs font-serif font-bold">
                    {t.patronName}
                  </strong>
                  <Badge variant="purple" size="xs">
                    {t.vehicleMakeModel}
                  </Badge>
                </div>
                <p className="text-[11px] text-stone-600">
                  Chauffeur: <strong>{t.chauffeurName}</strong> ({t.chauffeurMobileNumber}) • Butler: {t.assignedButler}
                </p>
              </div>

              <div className="flex items-center gap-4 text-right shrink-0">
                <Badge variant="success" size="xs" withDot>
                  Porte-Cochère Ready ({t.sanctuaryPorteCochereArrivalMinutes} mins)
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isPagingModalOpen && (
        <ChauffeurDispatchPagingModal
          isOpen={isPagingModalOpen}
          onClose={() => setIsPagingModalOpen(false)}
          onPagingDispatched={(rec) => setPagingTickets([rec, ...pagingTickets])}
        />
      )}
    </div>
  );
};
