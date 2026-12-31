import React, { useState } from 'react';
import { SAMPLE_INBOUND_CALLS, InboundCallLog } from '../../data/voiceIvrData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  PhoneIncoming,
  PhoneCall,
  Clock,
  CheckCircle2,
  FileText,
  User,
  Sparkles
} from 'lucide-react';

export const InboundCallTelephonyLedgerView: React.FC = () => {
  const [calls, setCalls] = useState<InboundCallLog[]>(SAMPLE_INBOUND_CALLS);

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <PhoneIncoming className="w-5 h-5 text-[#8C2D4A]" />
              Inbound Telephony Call Ledger & Automatic Speech Transcripts
            </h3>
            <Badge variant="gold" size="xs">
              AI Speech Recognition
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Historical telephony logs, automated intent classification, and transcription archives.
          </p>
        </div>

        <span className="text-[10px] text-stone-400 font-mono">
          {calls.length} Inbound Calls Recorded
        </span>
      </div>

      {/* Calls List */}
      <div className="space-y-3">
        {calls.map((call) => (
          <div
            key={call.callId}
            className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-sm text-[#8C2D4A]">
                  {call.callerPhoneNumber}
                </span>
                <strong className="text-stone-900 text-xs font-serif font-bold">
                  {call.callerPatronName}
                </strong>
                <Badge variant="purple" size="xs">
                  {call.vipTier}
                </Badge>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-stone-500">
                  {new Date(call.receivedAt).toLocaleTimeString()} ({call.durationSeconds}s)
                </span>
                <Badge
                  variant={call.callDisposition === 'booked_appointment' ? 'success' : 'gold'}
                  size="xs"
                  withDot
                >
                  {call.callDisposition === 'booked_appointment'
                    ? 'Booked Appointment ✓'
                    : 'Transferred to Staff'}
                </Badge>
              </div>
            </div>

            <div className="p-3 bg-white rounded-xl border border-[#E8DFC8] space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-stone-500">Detected Intent:</span>
                <strong className="text-[#8C2D4A] font-bold">{call.callerIntentDetected}</strong>
              </div>
              <p className="text-[11px] text-stone-700 leading-relaxed italic pt-1 border-t border-stone-100">
                "{call.automatedTranscriptSnippet}"
              </p>
            </div>

            <div className="flex items-center justify-between text-[10px] text-stone-400 font-mono pt-1">
              <span>Routed Department: {call.routedDepartment}</span>
              <span className="text-emerald-700 font-bold">Audio Recording Encrypted ✓</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
