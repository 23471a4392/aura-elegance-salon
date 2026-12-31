import React, { useState } from 'react';
import { CONCIERGE_KNOWLEDGE_BASE, ConciergeKnowledgeEntry } from '../../data/aiStylistData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Sparkles,
  Bot,
  User,
  Send,
  X,
  Calendar,
  Heart,
  HelpCircle,
  Clock,
  ArrowRight
} from 'lucide-react';

export interface StyleAdvisorChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  customerName?: string;
  onBookService?: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'concierge';
  text: string;
  timestamp: string;
  actionButton?: {
    label: string;
    onClick: () => void;
  };
}

export const StyleAdvisorChatDrawer: React.FC<StyleAdvisorChatDrawerProps> = ({
  isOpen,
  onClose,
  customerName = 'Ananya Reddy',
  onBookService,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'concierge',
      text: `Namaste, ${customerName}! I am Aura's AI Style Concierge. How may I assist your beauty and aesthetic journey today? You can ask me about laser hair reduction, bridal milestones, hair botox chemistry, or bespoke fragrance compounding.`,
      timestamp: 'Just now',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  if (!isOpen) return null;

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // AI Concierge matching logic
    setTimeout(() => {
      const lower = text.toLowerCase();
      const matched = CONCIERGE_KNOWLEDGE_BASE.find((entry) =>
        entry.keywords.some((kw) => lower.includes(kw))
      );

      let responseText =
        "Thank you for inquiring with Aura Concierge. For your specific skin and hair profile, our Master Aesthetic Specialists recommend scheduling an in-person multi-spectral diagnostic scan at our Indiranagar Flagship.";
      let hasAction = false;

      if (matched) {
        responseText = matched.suggestedAnswer;
        hasAction = true;
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'concierge',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actionButton: hasAction
          ? {
              label: 'Reserve Priority Consultation',
              onClick: () => {
                onBookService?.();
                onClose();
              },
            }
          : undefined,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end bg-black/40 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-[#E8DFC8]">
        {/* Drawer Header */}
        <div className="p-4 bg-gradient-to-r from-stone-900 to-[#8C2D4A] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <strong className="font-serif text-sm font-bold text-white">Aura AI Style Concierge</strong>
                <Badge variant="gold" size="xs">Live Online</Badge>
              </div>
              <span className="text-[10px] text-stone-200 block">
                Trained on CDSCO Protocols & French Artistry Standards
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="p-3 bg-[#FAF7F2] border-b border-[#E8DFC8] space-y-1.5">
          <span className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block">
            Suggested Consultations:
          </span>
          <div className="flex gap-1.5 overflow-x-auto pb-1 text-[10px]">
            {CONCIERGE_KNOWLEDGE_BASE.map((kb) => (
              <button
                type="button"
                key={kb.id}
                onClick={() => handleSendMessage(kb.questionPattern)}
                className="px-2.5 py-1 rounded-full bg-white border border-[#E8DFC8] text-stone-700 whitespace-nowrap hover:bg-[#8C2D4A] hover:text-white transition-all cursor-pointer"
              >
                {kb.questionPattern.substring(0, 32)}...
              </button>
            ))}
          </div>
        </div>

        {/* Chat Stream Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs bg-stone-50/50">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'concierge' && (
                <div className="w-7 h-7 rounded-full bg-[#8C2D4A] text-white flex items-center justify-center shrink-0 text-xs">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              )}

              <div
                className={`max-w-[85%] p-3 rounded-2xl space-y-2 ${
                  m.sender === 'user'
                    ? 'bg-[#8C2D4A] text-white rounded-br-none shadow-xs'
                    : 'bg-white border border-[#E8DFC8] text-stone-800 rounded-bl-none shadow-xs'
                }`}
              >
                <p className="leading-relaxed text-[11px]">{m.text}</p>
                <span
                  className={`text-[9px] block ${
                    m.sender === 'user' ? 'text-white/70 text-right' : 'text-stone-400'
                  }`}
                >
                  {m.timestamp}
                </span>

                {m.actionButton && (
                  <Button
                    variant="gold"
                    size="xs"
                    className="w-full mt-1 font-bold"
                    leftIcon={<Calendar className="w-3 h-3" />}
                    onClick={m.actionButton.onClick}
                  >
                    {m.actionButton.label}
                  </Button>
                )}
              </div>

              {m.sender === 'user' && (
                <div className="w-7 h-7 rounded-full bg-stone-700 text-white flex items-center justify-center shrink-0 text-xs">
                  <User className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-2 items-center text-stone-400 text-xs pl-9">
              <span className="animate-pulse">Aura Concierge is reviewing clinical database...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3 bg-white border-t border-[#E8DFC8] flex items-center gap-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask anything about rituals, laser, hair..."
            className="flex-1 px-3 py-2 rounded-xl border border-[#E8DFC8] text-xs focus:ring-1 focus:ring-[#8C2D4A] outline-none"
          />
          <Button
            variant="primary"
            size="sm"
            type="submit"
            leftIcon={<Send className="w-3.5 h-3.5" />}
          >
            Send
          </Button>
        </form>
      </div>
    </div>
  );
};
