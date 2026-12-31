import React, { useState } from 'react';
import { RevenueAnalyticsView } from '../analytics/RevenueAnalyticsView';
import { BranchComparisonMatrix } from '../analytics/BranchComparisonMatrix';
import { ServiceProfitabilityMatrix } from '../analytics/ServiceProfitabilityMatrix';
import { CustomerRetentionCohort } from '../analytics/CustomerRetentionCohort';
import { ReportsCenterView } from '../reports/ReportsCenterView';
import { BridalAtelierSuite } from '../bridal/BridalAtelierSuite';
import { CampaignManagerView } from '../campaigns/CampaignManagerView';
import { StockTransferManager } from '../inventory/StockTransferManager';
import { FranchiseGovernanceSuite } from '../franchise/FranchiseGovernanceSuite';
import { GuestExperienceSentimentSuite } from '../sentiment/GuestExperienceSentimentSuite';
import { VanityFleetLogisticsSuite } from '../fleet/VanityFleetLogisticsSuite';
import { SalonLegalComplianceSuite } from '../legal/SalonLegalComplianceSuite';
import { Tabs } from '../ui/Tabs';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  TrendingUp,
  DollarSign,
  Users,
  Award,
  Layers,
  Sparkles,
  BarChart3,
  FileSpreadsheet,
  Building,
  Building2,
  ShieldCheck,
  Crown,
  Megaphone,
  Truck,
  Heart,
  Navigation,
  Scale,
} from 'lucide-react';

export const CeoExecutiveSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    | 'overview'
    | 'branches'
    | 'profitability'
    | 'retention'
    | 'reports'
    | 'bridal'
    | 'campaigns'
    | 'transfers'
    | 'franchise'
    | 'sentiment'
    | 'fleet'
    | 'legal'
  >('overview');

  const tabs = [
    { id: 'overview' as const, label: 'Executive Financial Overview', icon: <DollarSign className="w-3.5 h-3.5" /> },
    { id: 'franchise' as const, label: 'Franchise Royalties & Mystery Audit', icon: <Building2 className="w-3.5 h-3.5" /> },
    { id: 'legal' as const, label: 'Legal NDAs & Trade Secrets', icon: <Scale className="w-3.5 h-3.5" /> },
    { id: 'sentiment' as const, label: 'Guest Sentiment & NPS Telemetry', icon: <Heart className="w-3.5 h-3.5" /> },
    { id: 'fleet' as const, label: 'Bridal Mobile Vanity Fleet', icon: <Truck className="w-3.5 h-3.5" /> },
    { id: 'bridal' as const, label: 'Haute Bridal Atelier & Contracts', icon: <Crown className="w-3.5 h-3.5" /> },
    { id: 'campaigns' as const, label: 'Festive Marketing Campaigns', icon: <Megaphone className="w-3.5 h-3.5" /> },
    { id: 'transfers' as const, label: 'Inter-Branch Stock Logistics', icon: <Truck className="w-3.5 h-3.5" /> },
    { id: 'branches' as const, label: '5 Branch Benchmarks', icon: <Building className="w-3.5 h-3.5" /> },
    { id: 'profitability' as const, label: 'Service Unit Economics', icon: <TrendingUp className="w-3.5 h-3.5" /> },
    { id: 'retention' as const, label: 'Cohort Retention & LTV', icon: <Users className="w-3.5 h-3.5" /> },
    { id: 'reports' as const, label: 'Tax & Compliance Reports', icon: <FileSpreadsheet className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="space-y-6 text-xs animate-fadeIn">
      {/* CEO Executive Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-stone-900 via-stone-950 to-[#58182b] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40">
              Founder & CEO Executive Suite
            </span>
            <span className="text-[11px] text-stone-300">Aura Elegance Luxury Group</span>
          </div>

          <h2 className="font-serif text-3xl font-bold text-white">
            Enterprise Governance & Growth Dashboard
          </h2>

          <p className="text-xs text-stone-300 max-w-xl leading-relaxed">
            Consolidated real-time intelligence across Indiranagar, Lavelle Road, Whitefield, Koramangala, and Sadashivanagar sanctuaries.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-center shrink-0 space-y-0.5">
          <span className="text-[9px] uppercase font-bold tracking-wider text-stone-300 block">
            Annual Run Rate (ARR)
          </span>
          <strong className="font-serif text-2xl font-bold text-[#D4AF37] block">
            ₹10.5 Crores
          </strong>
          <span className="text-[10px] text-emerald-400 font-semibold block">
            ↑ 22.8% YoY Organic Growth
          </span>
        </div>
      </div>

      {/* Tabs Navigation */}
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab 1: Financial Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <RevenueAnalyticsView />
          <BranchComparisonMatrix />
        </div>
      )}

      {/* Tab 2: Branches */}
      {activeTab === 'branches' && (
        <div className="space-y-6">
          <BranchComparisonMatrix />
        </div>
      )}

      {/* Tab 3: Profitability */}
      {activeTab === 'profitability' && (
        <div className="space-y-6">
          <ServiceProfitabilityMatrix />
        </div>
      )}

      {/* Tab 4: Retention */}
      {activeTab === 'retention' && (
        <div className="space-y-6">
          <CustomerRetentionCohort />
        </div>
      )}

      {/* Tab 5: Reports */}
      {activeTab === 'reports' && (
        <div className="space-y-6">
          <ReportsCenterView />
        </div>
      )}

      {/* Tab 6: Bridal Atelier */}
      {activeTab === 'bridal' && (
        <div className="space-y-6">
          <BridalAtelierSuite />
        </div>
      )}

      {/* Tab 7: Campaigns */}
      {activeTab === 'campaigns' && (
        <div className="space-y-6">
          <CampaignManagerView />
        </div>
      )}

      {/* Tab 8: Stock Logistics */}
      {activeTab === 'transfers' && (
        <div className="space-y-6">
          <StockTransferManager />
        </div>
      )}

      {/* Tab 9: Franchise Royalties & Governance */}
      {activeTab === 'franchise' && <FranchiseGovernanceSuite />}

      {/* Tab 9.5: Legal Covenants & Formulation IP Vault */}
      {activeTab === 'legal' && <SalonLegalComplianceSuite />}

      {/* Tab 10: Guest Sentiment & NPS Telemetry */}
      {activeTab === 'sentiment' && <GuestExperienceSentimentSuite />}

      {/* Tab 11: Bridal Mobile Vanity Fleet */}
      {activeTab === 'fleet' && <VanityFleetLogisticsSuite />}
    </div>
  );
};
