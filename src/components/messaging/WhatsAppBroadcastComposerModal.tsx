import React, { useState } from 'react';
import { BroadcastCampaignBatch } from '../../data/messagingAutomationData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  MessageSquare,
  Send,
  Sparkles,
  Users,
  Smartphone,
  CheckCheck,
  Calendar
} from 'lucide-react';

export interface WhatsAppBroadcastComposerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBroadcastDispatched?: (batch: BroadcastCampaignBatch) => void;
}

export const WhatsAppBroadcastComposerModal: React.FC<WhatsAppBroadcastComposerModalProps> = ({
  isOpen,
  onClose,
  onBroadcastDispatched,
}) => {
  const [campaignTitle, setCampaignTitle] = useState('Diwali Royal Saffron & Gold Radiance Preview');
  const [targetAudience, setTargetAudience] = useState('Platinum & Imperial Diamond Members (88 Patrons)');
  const [messageBody, setMessageBody] = useState(
    '✨ Royal Festive Radiance Awaits! Experience our limited-edition Kashmiri Saffron Shirodhara & 24K Gold Collagen Facial before Muhurtham dates fill up.'
  );

  if (!isOpen) return null;

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();

    const batch: BroadcastCampaignBatch = {
      batchId: `CAMP-WA-2026-0${Math.floor(10 + Math.random() * 90)}`,
      campaignTitle,
      targetAudience,
      scheduledDate: new Date().toISOString().split('T')[0],
      channel: 'WhatsApp Business API',
      messageBody,
      deliveryStats: {
        sent: 88,
        delivered: 88,
        read: 12,
        clickedBook: 4,
      },
    };

    onBroadcastDispatched?.(batch);
    alert(`Broadcast "${campaignTitle}" dispatched via Meta Cloud API to ${targetAudience}!`);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title="Meta WhatsApp Business API Broadcast Campaign Studio"
      subtitle="Craft and dispatch verified branded WhatsApp communications to targeted guest segments"
    >
      <form onSubmit={handleDispatch} className="space-y-6 text-xs text-stone-800">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {/* Form Controls */}
          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Campaign Title *
              </label>
              <input
                type="text"
                required
                value={campaignTitle}
                onChange={(e) => setCampaignTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs font-serif font-bold"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Target Patron Audience Segment *
              </label>
              <select
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs font-medium"
              >
                <option value="Platinum & Imperial Diamond Members (88 Patrons)">Platinum & Imperial Diamond Members (88 Patrons)</option>
                <option value="Bridal & Pre-Bridal Enquiries (142 Patrons)">Bridal & Pre-Bridal Enquiries (142 Patrons)</option>
                <option value="Dormant 90-Day Guests (215 Patrons)">Dormant 90-Day Guests (215 Patrons)</option>
                <option value="All Indiranagar Flagship Guests (620 Patrons)">All Indiranagar Flagship Guests (620 Patrons)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                HSM Approved Message Template Content *
              </label>
              <textarea
                rows={5}
                required
                value={messageBody}
                onChange={(e) => setMessageBody(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs leading-relaxed"
              />
            </div>
          </div>

          {/* Smartphone WhatsApp Chat Bubble Preview */}
          <div className="space-y-2">
            <span className="font-bold text-stone-700 text-xs block">
              Smartphone Live WhatsApp Preview:
            </span>

            <div className="p-4 rounded-3xl bg-[#ECE5DD] border border-stone-300 shadow-inner space-y-3 font-sans max-w-xs mx-auto">
              <div className="flex items-center justify-between text-[10px] text-stone-500 border-b border-stone-300 pb-1.5">
                <span className="font-bold text-stone-700">Aura Elegance Sanctuaries</span>
                <Badge variant="success" size="xs">Verified Business ✓</Badge>
              </div>

              {/* Message Bubble */}
              <div className="p-3.5 rounded-2xl bg-white rounded-tl-none shadow-xs space-y-2 text-stone-900 text-xs">
                <p className="leading-relaxed">{messageBody}</p>
                <div className="flex items-center justify-end gap-1 text-[9px] text-stone-400">
                  <span>12:45 PM</span>
                  <CheckCheck className="w-3.5 h-3.5 text-blue-500" />
                </div>
              </div>

              {/* Quick Reply CTA Buttons */}
              <div className="space-y-1">
                <button
                  type="button"
                  className="w-full py-2 rounded-xl bg-white text-emerald-700 font-bold text-center text-xs shadow-xs hover:bg-stone-50"
                >
                  Book Royal Ritual Now
                </button>
                <button
                  type="button"
                  className="w-full py-2 rounded-xl bg-white text-emerald-700 font-bold text-center text-xs shadow-xs hover:bg-stone-50"
                >
                  View Sanctuary Menu
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-stone-200">
          <Button variant="ghost" size="sm" type="button" onClick={onClose}>
            Cancel
          </Button>

          <Button variant="primary" size="md" type="submit" leftIcon={<Send className="w-4 h-4" />}>
            Dispatch Broadcast to Segment
          </Button>
        </div>
      </form>
    </Modal>
  );
};
