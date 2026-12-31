import React, { useState } from 'react';
import { AutomatedTriggerRulesView } from './AutomatedTriggerRulesView';
import { WhatsAppBroadcastComposerModal } from './WhatsAppBroadcastComposerModal';
import { SAMPLE_BROADCAST_BATCHES, BroadcastCampaignBatch } from '../../data/messagingAutomationData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  MessageSquare,
  Zap,
  Send,
  Users,
  CheckCircle2,
  Calendar
} from 'lucide-react';

export const OmnichannelMessagingAutomationSuite: React.FC = () => {
  const [isBroadcastModalOpen, setIsBroadcastModalOpen] = useState(false);
  const [batches, setBatches] = useState<BroadcastCampaignBatch[]>(SAMPLE_BROADCAST_BATCHES);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#1C2C24] to-[#254C3A] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <MessageSquare className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Omnichannel Messaging & Meta WhatsApp API
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            WhatsApp Automation & Broadcast Studio
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Automated 24h pre-appointment reminders, 72h post-chemical peel check-ins, 90-day dormant win-backs, and high-conversion festive broadcast campaigns.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="gold"
            size="md"
            leftIcon={<Send className="w-4 h-4" />}
            onClick={() => setIsBroadcastModalOpen(true)}
          >
            New WhatsApp Broadcast
          </Button>
        </div>
      </div>

      <AutomatedTriggerRulesView
        onOpenNewBroadcastModal={() => setIsBroadcastModalOpen(true)}
      />

      {/* Broadcast History */}
      <div className="p-6 rounded-2xl bg-white border border-[#E8DFC8] space-y-4 text-xs">
        <h3 className="font-serif font-bold text-lg text-stone-900 pb-3 border-b border-[#F3EDE2]">
          Recent Dispatched Broadcast Batches
        </h3>

        <div className="space-y-3">
          {batches.map((batch) => (
            <div
              key={batch.batchId}
              className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                    {batch.batchId}
                  </span>
                  <strong className="text-stone-900 text-xs font-serif font-bold">
                    {batch.campaignTitle}
                  </strong>
                </div>
                <p className="text-[11px] text-stone-600">
                  Target: <strong>{batch.targetAudience}</strong> • Dispatched: {batch.scheduledDate}
                </p>
              </div>

              <div className="flex items-center gap-4 text-center shrink-0">
                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase font-bold text-stone-400 block">Delivered</span>
                  <strong className="font-mono text-xs text-emerald-700 font-bold">
                    {batch.deliveryStats.delivered}/{batch.deliveryStats.sent}
                  </strong>
                </div>

                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase font-bold text-stone-400 block">Read Rate</span>
                  <strong className="font-mono text-xs text-blue-700 font-bold">
                    {Math.round((batch.deliveryStats.read / batch.deliveryStats.delivered) * 100)}%
                  </strong>
                </div>

                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase font-bold text-stone-400 block">Bookings</span>
                  <strong className="font-mono text-xs text-[#8C2D4A] font-bold">
                    {batch.deliveryStats.clickedBook}
                  </strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isBroadcastModalOpen && (
        <WhatsAppBroadcastComposerModal
          isOpen={isBroadcastModalOpen}
          onClose={() => setIsBroadcastModalOpen(false)}
          onBroadcastDispatched={(batch) => setBatches([batch, ...batches])}
        />
      )}
    </div>
  );
};
