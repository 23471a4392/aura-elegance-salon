import React, { useState } from 'react';
import { MASTER_IVR_NODES, VoiceIvrMenuNode } from '../../data/voiceIvrData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  PhoneCall,
  PhoneOff,
  Mic,
  Volume2,
  VolumeX,
  Sparkles,
  Users,
  CheckCircle2
} from 'lucide-react';

export const InteractiveVoiceConciergeSimulator: React.FC = () => {
  const [isInCall, setIsInCall] = useState(false);
  const [currentPrompt, setCurrentPrompt] = useState(
    'Welcome to Aura Elegance Luxury Sanctuaries. Please select from our concierge menu...'
  );
  const [activeNode, setActiveNode] = useState<VoiceIvrMenuNode | null>(null);

  const startCall = () => {
    setIsInCall(true);
    setCurrentPrompt(
      'Welcome to Aura Elegance Sanctuaries. For Bridal Atelier press 1, for Alma Laser Clinic press 2, for Ayurvedic Shirodhara press 3, or press 0 for Human Concierge.'
    );
    setActiveNode(null);
  };

  const endCall = () => {
    setIsInCall(false);
    setCurrentPrompt('Call ended. Thank you for calling Aura Elegance.');
    setActiveNode(null);
  };

  const pressDtmf = (key: string) => {
    if (!isInCall) return;

    const node = MASTER_IVR_NODES.find((n) => n.dtmfKey === key);
    if (node) {
      setActiveNode(node);
      setCurrentPrompt(
        `Routing to ${node.departmentName}: "${node.voiceAudioPromptText}" Connecting to ${node.assignedSpecialistTeam}...`
      );
    }
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-[#8C2D4A]" />
              Interactive Luxury Salon Telephony & Voice Concierge Simulator
            </h3>
            <Badge variant="gold" size="xs">
              SIP Trunk / Twilio Voice
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Simulate 24/7 intelligent voice response, VIP patron recognition, and automatic DTMF telephony routing.
          </p>
        </div>

        <Badge variant={isInCall ? 'success' : 'stone'} size="xs" withDot>
          {isInCall ? 'Call Active (00:34)' : 'Line Ready'}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Simulated Phone Screen */}
        <div className="p-6 rounded-3xl bg-gradient-to-b from-stone-900 to-black text-white shadow-2xl border-2 border-[#D4AF37]/50 max-w-sm mx-auto w-full space-y-6 text-center">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block">
              Aura Front Desk Telephony
            </span>
            <strong className="font-serif text-lg text-white block">
              +91 (80) 4920-AURA
            </strong>
            <span className="text-[11px] text-stone-400 block font-mono">
              {isInCall ? 'Connected • 100% HD Voice' : 'Idle'}
            </span>
          </div>

          {/* Audio Waveform Simulator */}
          <div className="h-16 flex items-center justify-center gap-1">
            {isInCall ? (
              [12, 28, 44, 20, 36, 48, 24, 40, 16, 32].map((height, i) => (
                <div
                  key={i}
                  className="w-1.5 bg-[#D4AF37] rounded-full animate-pulse"
                  style={{ height: `${height}px`, animationDelay: `${i * 0.1}s` }}
                />
              ))
            ) : (
              <span className="text-stone-600 text-xs font-mono">Line Disconnected</span>
            )}
          </div>

          {/* Prompt Transcript Display */}
          <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10 text-[11px] text-stone-200 leading-relaxed min-h-[70px] flex items-center justify-center italic">
            "{currentPrompt}"
          </div>

          {/* Call Controls */}
          <div>
            {!isInCall ? (
              <Button
                variant="primary"
                size="md"
                className="w-full bg-emerald-700 hover:bg-emerald-800 font-bold"
                leftIcon={<PhoneCall className="w-4 h-4" />}
                onClick={startCall}
              >
                Place Inbound Call to Salon
              </Button>
            ) : (
              <Button
                variant="outline"
                size="md"
                className="w-full text-rose-400 border-rose-500 hover:bg-rose-950 font-bold"
                leftIcon={<PhoneOff className="w-4 h-4" />}
                onClick={endCall}
              >
                Disconnect Call
              </Button>
            )}
          </div>
        </div>

        {/* DTMF Interactive Keypad */}
        <div className="space-y-4">
          <span className="font-serif font-bold text-sm text-stone-900 block">
            Telephony DTMF Routing Keys:
          </span>

          <div className="grid grid-cols-2 gap-3">
            {MASTER_IVR_NODES.map((node) => (
              <button
                type="button"
                key={node.dtmfKey}
                disabled={!isInCall}
                onClick={() => pressDtmf(node.dtmfKey)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer space-y-1 ${
                  activeNode?.dtmfKey === node.dtmfKey
                    ? 'bg-[#FAF7F2] border-[#8C2D4A] ring-1 ring-[#8C2D4A]'
                    : 'bg-white border-[#E8DFC8] hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-base text-[#8C2D4A] px-2 py-0.5 rounded bg-stone-100">
                    KEY {node.dtmfKey}
                  </span>
                  <Badge variant="gold" size="xs">
                    {node.dtmfKey === '0' ? 'Direct Human' : 'Auto Route'}
                  </Badge>
                </div>

                <strong className="text-stone-900 block text-xs font-serif font-bold leading-snug">
                  {node.departmentName}
                </strong>
                <p className="text-[10px] text-stone-500">
                  Target: {node.assignedSpecialistTeam}
                </p>
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] text-[11px] text-stone-600">
            <strong>VIP Recognition:</strong> If an inbound caller is recognized in the CRM (e.g. Ananya Reddy), IVR skips generic greetings and immediately addresses the caller by name with Master Stylist availability.
          </div>
        </div>
      </div>
    </div>
  );
};
