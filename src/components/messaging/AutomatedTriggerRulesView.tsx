import React, { useState } from 'react';
import { MASTER_CRM_TRIGGERS, AutomatedCrmTriggerRule } from '../../data/messagingAutomationData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  MessageSquare,
  Sparkles,
  Send,
  Zap,
  CheckCircle2,
  Clock,
  Check,
  Plus
} from 'lucide-react';

export interface AutomatedTriggerRulesViewProps {
  onOpenNewBroadcastModal?: () => void;
}

export const AutomatedTriggerRulesView: React.FC<AutomatedTriggerRulesViewProps> = ({
  onOpenNewBroadcastModal,
}) => {
  const [triggers, setTriggers] = useState<AutomatedCrmTriggerRule[]>(MASTER_CRM_TRIGGERS);

  const toggleTrigger = (id: string) => {
    setTriggers(
      triggers.map((t) => (t.id === id ? { ...t, isActive: !t.isActive } : t))
    );
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#8C2D4A]" />
              Automated CRM Triggers & WhatsApp Event Dispatchers
            </h3>
            <Badge variant="gold" size="xs">
              Meta Cloud API
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Zero-latency automated lifecycle notifications for 24h reminders, post-care check-ins, and VIP win-back triggers.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<Send className="w-4 h-4" />}
          onClick={onOpenNewBroadcastModal}
        >
          Create Festive WhatsApp Broadcast
        </Button>
      </div>

      {/* Triggers List */}
      <div className="space-y-4">
        {triggers.map((trig) => (
          <div
            key={trig.id}
            className={`p-4 rounded-2xl border transition-all space-y-3 ${
              trig.isActive ? 'bg-[#FAF7F2] border-[#E8DFC8]' : 'bg-stone-50 border-stone-200 opacity-60'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <strong className="text-stone-900 text-xs font-serif font-bold">
                  {trig.name}
                </strong>
                <Badge variant="purple" size="xs">
                  {trig.channel}
                </Badge>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-stone-500">
                  {trig.totalTriggeredCount.toLocaleString()} Sent • {trig.deliverySuccessRatePercent}% Delivered
                </span>

                <button
                  type="button"
                  onClick={() => toggleTrigger(trig.id)}
                  className={`px-3 py-1 rounded-full text-[10px] font-bold cursor-pointer transition-all ${
                    trig.isActive
                      ? 'bg-emerald-700 text-white'
                      : 'bg-stone-200 text-stone-600'
                  }`}
                >
                  {trig.isActive ? 'Active Rule' : 'Paused'}
                </button>
              </div>
            </div>

            <div className="p-3 bg-white rounded-xl border border-[#E8DFC8] text-[11px] text-stone-700 font-sans leading-relaxed">
              <span className="text-[10px] font-bold text-stone-400 block mb-1 uppercase tracking-wider">
                Approved HSM Message Template:
              </span>
              "{trig.templateSnippet}"
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
