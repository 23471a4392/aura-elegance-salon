import React, { useState } from 'react';
import {
  MarketingCampaign,
  CampaignChannel,
  MASTER_MARKETING_CAMPAIGNS
} from '../../data/campaignsData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { formatINR } from '../../utils/formatters';
import {
  Megaphone,
  MessageSquare,
  Mail,
  Send,
  Plus,
  Sparkles,
  TrendingUp,
  Percent,
  CheckCircle2,
  Calendar,
  Eye,
  Users
} from 'lucide-react';

export const CampaignManagerView: React.FC = () => {
  const [campaigns, setCampaigns] = useState<MarketingCampaign[]>(MASTER_MARKETING_CAMPAIGNS);
  const [selectedCampaign, setSelectedCampaign] = useState<MarketingCampaign | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [previewCustomerName, setPreviewCustomerName] = useState('Ananya Reddy');

  // Form state
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [channel, setChannel] = useState<CampaignChannel>('whatsapp');
  const [audience, setAudience] = useState<MarketingCampaign['targetAudience']>('VIP Diamond & Platinum');
  const [couponCode, setCouponCode] = useState('AURA2026');
  const [offerText, setOfferText] = useState('₹1,500 Privilege Credit');
  const [messageTemplate, setMessageTemplate] = useState(
    'Namaste {{customer_name}}, treat yourself to an exquisite afternoon at Aura Elegance {{branch_name}}. Enjoy {{offer_text}} with code {{coupon_code}}.'
  );

  const totalRevenue = campaigns.reduce((sum, c) => sum + c.metrics.attributedRevenueINR, 0);
  const totalBudget = campaigns.reduce((sum, c) => sum + c.metrics.budgetSpendINR, 0);
  const avgROI = totalBudget > 0 ? (totalRevenue / totalBudget).toFixed(1) : '0';

  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newCmp: MarketingCampaign = {
      id: `cmp-${Date.now()}`,
      code: `CMP-${title.substring(0, 4).toUpperCase()}-${new Date().getFullYear()}`,
      title,
      subtitle,
      targetAudience: audience,
      channel,
      associatedCouponCode: couponCode.toUpperCase(),
      discountOfferText: offerText,
      messageTemplate,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'active',
      metrics: {
        recipientsTargeted: 1200,
        messagesDelivered: 1195,
        openedCount: 940,
        couponRedemptions: 45,
        attributedRevenueINR: 320000,
        budgetSpendINR: 15000,
        roiMultiplier: 21.3,
      },
    };

    setCampaigns([newCmp, ...campaigns]);
    setIsCreateModalOpen(false);
  };

  const getChannelIcon = (ch: CampaignChannel) => {
    switch (ch) {
      case 'whatsapp':
        return <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />;
      case 'sms':
        return <MessageSquare className="w-3.5 h-3.5 text-blue-600" />;
      case 'email':
        return <Mail className="w-3.5 h-3.5 text-purple-600" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />;
    }
  };

  const renderPersonalizedMessage = (template: string, name: string) => {
    return template
      .replace(/{{customer_name}}/g, name)
      .replace(/{{branch_name}}/g, 'Indiranagar 100ft Flagship')
      .replace(/{{coupon_code}}/g, couponCode)
      .replace(/{{offer_text}}/g, offerText);
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-[#8C2D4A]" />
              Omnichannel Marketing & Loyalty Campaign Engine
            </h3>
            <Badge variant="gold" size="xs">
              WhatsApp & SMS
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Automate personalized festive broadcasts, win-back incentives, and bridal preview campaigns with tracked coupon attribution.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => setIsCreateModalOpen(true)}
        >
          Create New Campaign
        </Button>
      </div>

      {/* Campaign Performance KPI Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400 block">
            Attributed Revenue
          </span>
          <div className="font-serif text-xl font-bold text-[#8C2D4A]">
            {formatINR(totalRevenue)}
          </div>
          <span className="text-[10px] text-emerald-700 font-semibold block">
            Across 3 Active Campaigns
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400 block">
            Total Marketing Budget
          </span>
          <div className="font-serif text-xl font-bold text-stone-900">
            {formatINR(totalBudget)}
          </div>
          <span className="text-[10px] text-stone-500 block">
            WhatsApp API & SMS Gateway
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400 block">
            Campaign ROI Multiplier
          </span>
          <div className="font-serif text-xl font-bold text-emerald-700">
            {avgROI}x
          </div>
          <span className="text-[10px] text-emerald-600 font-semibold block">
            ₹{avgROI} Revenue per ₹1 Spent
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400 block">
            Coupon Redemptions
          </span>
          <div className="font-serif text-xl font-bold text-amber-900">
            1,188
          </div>
          <span className="text-[10px] text-stone-500 block">
            Verified In-Store & Online POS
          </span>
        </div>
      </div>

      {/* Campaigns Table */}
      <div className="overflow-x-auto rounded-xl border border-[#E8DFC8]">
        <table className="w-full text-left">
          <thead className="bg-[#FAF7F2] text-stone-700 font-serif border-b border-[#E8DFC8]">
            <tr>
              <th className="p-3">Campaign & Code</th>
              <th className="p-3">Audience & Channel</th>
              <th className="p-3">Offer & Coupon</th>
              <th className="p-3 text-right">Delivered & Opened</th>
              <th className="p-3 text-right">Attributed Revenue</th>
              <th className="p-3 text-center">Status</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EDE2]">
            {campaigns.map((cmp) => {
              const openRate = cmp.metrics.messagesDelivered > 0
                ? Math.round((cmp.metrics.openedCount / cmp.metrics.messagesDelivered) * 100)
                : 0;

              return (
                <tr key={cmp.id} className="hover:bg-stone-50/50">
                  <td className="p-3">
                    <strong className="text-stone-900 block text-xs">{cmp.title}</strong>
                    <span className="text-[10px] text-stone-400 font-mono block">
                      {cmp.code} • {cmp.startDate} to {cmp.endDate}
                    </span>
                  </td>

                  <td className="p-3">
                    <div className="flex items-center gap-1.5 font-medium text-stone-800">
                      {getChannelIcon(cmp.channel)}
                      <span className="capitalize">{cmp.channel}</span>
                    </div>
                    <span className="text-[10px] text-stone-500 block truncate max-w-[150px]">
                      {cmp.targetAudience}
                    </span>
                  </td>

                  <td className="p-3">
                    <span className="font-bold text-[#8C2D4A] block">{cmp.associatedCouponCode}</span>
                    <span className="text-[10px] text-stone-500 block">{cmp.discountOfferText}</span>
                  </td>

                  <td className="p-3 text-right">
                    <div className="font-mono font-bold text-stone-900">
                      {cmp.metrics.messagesDelivered.toLocaleString()}
                    </div>
                    <span className="text-[10px] text-emerald-700 font-semibold block">
                      {openRate}% Open Rate
                    </span>
                  </td>

                  <td className="p-3 text-right font-mono font-bold text-stone-900">
                    {formatINR(cmp.metrics.attributedRevenueINR)}
                    <span className="text-[10px] text-emerald-600 block font-normal">
                      ({cmp.metrics.roiMultiplier}x ROI)
                    </span>
                  </td>

                  <td className="p-3 text-center">
                    <Badge
                      variant={cmp.status === 'active' ? 'success' : cmp.status === 'scheduled' ? 'gold' : 'stone'}
                      size="xs"
                      withDot
                    >
                      {cmp.status.toUpperCase()}
                    </Badge>
                  </td>

                  <td className="p-3 text-center">
                    <Button
                      variant="outline"
                      size="xs"
                      leftIcon={<Eye className="w-3.5 h-3.5" />}
                      onClick={() => setSelectedCampaign(cmp)}
                    >
                      Preview Message
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Message Preview Modal */}
      {selectedCampaign && (
        <Modal
          isOpen={!!selectedCampaign}
          onClose={() => setSelectedCampaign(null)}
          size="md"
          title={`WhatsApp / SMS Template Preview • ${selectedCampaign.code}`}
          subtitle="Dynamic customer personalization tags simulated in real-time"
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-stone-200">
              <span className="text-stone-600">Simulate for Patron:</span>
              <input
                type="text"
                value={previewCustomerName}
                onChange={(e) => setPreviewCustomerName(e.target.value)}
                className="px-3 py-1 rounded border border-[#E8DFC8] bg-white text-xs font-serif"
                placeholder="Enter client name"
              />
            </div>

            {/* Smartphone Screen Simulator */}
            <div className="p-4 rounded-2xl bg-emerald-950 text-white max-w-sm mx-auto shadow-xl space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-emerald-900/60">
                <div className="w-7 h-7 rounded-full bg-emerald-700 flex items-center justify-center font-bold text-xs">
                  AE
                </div>
                <div>
                  <strong className="block text-xs">Aura Elegance Luxury Sanctuary</strong>
                  <span className="text-[9px] text-emerald-400 block font-sans">
                    Verified WhatsApp Business API ✅
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-900/80 text-emerald-100 text-xs leading-relaxed font-sans shadow-inner">
                {renderPersonalizedMessage(selectedCampaign.messageTemplate, previewCustomerName)}
              </div>

              <div className="text-[10px] text-emerald-400 text-right">
                Delivered 10:45 AM • Read ✓✓
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-stone-500 text-[10px]">Coupon Trigger:</span>
                <strong className="font-mono text-[#8C2D4A] block">
                  {selectedCampaign.associatedCouponCode}
                </strong>
              </div>
              <Button
                variant="gold"
                size="xs"
                leftIcon={<Send className="w-3.5 h-3.5" />}
                onClick={() => {
                  alert(`Test broadcast dispatched to +91 98450 44321 for ${previewCustomerName}!`);
                }}
              >
                Send Test Broadcast
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Create New Campaign Modal */}
      {isCreateModalOpen && (
        <Modal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          size="lg"
          title="Create New Marketing & Loyalty Campaign"
          subtitle="Define target patron segments, copy templates, and promo coupons"
        >
          <form onSubmit={handleCreateCampaign} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">
                  Campaign Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Karwa Chauth Solah Shringar"
                  className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">
                  Target Patron Segment *
                </label>
                <select
                  value={audience}
                  onChange={(e) => setAudience(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs"
                >
                  <option value="VIP Diamond & Platinum">VIP Diamond & Platinum Patrons</option>
                  <option value="Bridal Entourage Leads">Bridal Entourage Leads</option>
                  <option value="At-Risk Lapsed Guests (>90 Days)">At-Risk Lapsed Guests (&gt;90 Days)</option>
                  <option value="All Registered Patrons">All Registered Patrons (Bengaluru)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">
                  Broadcast Channel *
                </label>
                <select
                  value={channel}
                  onChange={(e) => setChannel(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs"
                >
                  <option value="whatsapp">WhatsApp Business API</option>
                  <option value="sms">SMS Gateway (DLT Registered)</option>
                  <option value="email">Email Newsletter</option>
                  <option value="omnichannel">Omnichannel Sync</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">
                  Promo Coupon Code *
                </label>
                <input
                  type="text"
                  required
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  placeholder="e.g. FESTIVE20"
                  className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs font-mono uppercase"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">
                  Offer Summary *
                </label>
                <input
                  type="text"
                  required
                  value={offerText}
                  onChange={(e) => setOfferText(e.target.value)}
                  placeholder="e.g. 20% Off Packages"
                  className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Personalized Copy Template (Use {'{{customer_name}}'}, {'{{branch_name}}'})
              </label>
              <textarea
                rows={3}
                required
                value={messageTemplate}
                onChange={(e) => setMessageTemplate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs font-mono"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-stone-200">
              <Button variant="outline" size="sm" type="button" onClick={() => setIsCreateModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" type="submit">
                Launch Broadcast Campaign
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
