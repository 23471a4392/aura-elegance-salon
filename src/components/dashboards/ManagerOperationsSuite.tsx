import React, { useState } from 'react';
import { FloorManagementView } from '../floor/FloorManagementView';
import { StaffRosterView } from '../staff/StaffRosterView';
import { StaffCommissionReport } from '../staff/StaffCommissionReport';
import { StaffRegistrationModal } from '../staff/StaffRegistrationModal';
import { InventoryDashboardView } from '../inventory/InventoryDashboardView';
import { EquipmentManagerView } from '../equipment/EquipmentManagerView';
import { MaintenanceLogModal } from '../equipment/MaintenanceLogModal';
import { PurchaseOrderModal } from '../inventory/PurchaseOrderModal';
import { BatchExpiryTracker } from '../inventory/BatchExpiryTracker';
import { VisualGanttScheduler } from '../scheduling/VisualGanttScheduler';
import { StockTransferManager } from '../inventory/StockTransferManager';
import { DayEndFloatClosingModal } from '../billing/DayEndFloatClosingModal';
import { ShiftSwapMarketplaceView } from '../staff/ShiftSwapMarketplaceView';
import { EmergencyReliefDispatchModal } from '../staff/EmergencyReliefDispatchModal';
import { EnvironmentalAmbienceSuite } from '../ambience/EnvironmentalAmbienceSuite';
import { OmnichannelMessagingAutomationSuite } from '../messaging/OmnichannelMessagingAutomationSuite';
import { GuestExperienceSentimentSuite } from '../sentiment/GuestExperienceSentimentSuite';
import { BrandPartnershipHubSuite } from '../partnerships/BrandPartnershipHubSuite';
import { SanctuaryIotFacilitySuite } from '../iot/SanctuaryIotFacilitySuite';
import { SanctuaryAcousticsMaintenanceSuite } from '../acoustics/SanctuaryAcousticsMaintenanceSuite';
import { MASTER_STAFF_MEMBERS } from '../../data/staffData';
import { EXPANDED_RETAIL_PRODUCTS } from '../../data/productsData';
import { SALON_EQUIPMENT_DATA, SalonEquipmentDevice } from '../../data/equipmentData';
import { PurchaseOrderDetailed } from '../../types/inventory';
import { StaffMemberDetailed } from '../../types/staff';
import { Tabs } from '../ui/Tabs';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Scissors,
  Users,
  Package,
  Wrench,
  DollarSign,
  Plus,
  ShieldCheck,
  TrendingUp,
  Layers,
  Truck,
  Calculator,
  ArrowLeftRight,
  Zap,
  Sun,
  MessageSquare,
  Heart,
  Globe2,
  Activity,
  Volume2,
} from 'lucide-react';

export const ManagerOperationsSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    | 'floor'
    | 'gantt'
    | 'staff'
    | 'shiftswaps'
    | 'inventory'
    | 'transfers'
    | 'partnerships'
    | 'equipment'
    | 'iot'
    | 'acoustics'
    | 'ambience'
    | 'messaging'
    | 'sentiment'
    | 'payroll'
  >('floor');
  const [staffList, setStaffList] = useState<StaffMemberDetailed[]>(MASTER_STAFF_MEMBERS);
  const [isRegisterStaffOpen, setIsRegisterStaffOpen] = useState(false);
  const [isPOModalOpen, setIsPOModalOpen] = useState(false);
  const [isDayEndModalOpen, setIsDayEndModalOpen] = useState(false);
  const [isEmergencyDispatchOpen, setIsEmergencyDispatchOpen] = useState(false);
  const [maintenanceDevice, setMaintenanceDevice] = useState<SalonEquipmentDevice | null>(null);

  const tabs = [
    { id: 'floor' as const, label: 'Live Floor & Station Occupancy', icon: <Scissors className="w-3.5 h-3.5" /> },
    { id: 'gantt' as const, label: 'Multi-Lane Gantt & Collisions', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'staff' as const, label: 'Staff Roster & HR', icon: <Users className="w-3.5 h-3.5" /> },
    { id: 'shiftswaps' as const, label: 'Staff Swaps & Marketplace', icon: <ArrowLeftRight className="w-3.5 h-3.5" /> },
    { id: 'inventory' as const, label: 'Inventory & Stock Orders', icon: <Package className="w-3.5 h-3.5" /> },
    { id: 'transfers' as const, label: 'Inter-Branch Stock Transfers', icon: <Truck className="w-3.5 h-3.5" /> },
    { id: 'partnerships' as const, label: 'Global Brand Consignments', icon: <Globe2 className="w-3.5 h-3.5" /> },
    { id: 'equipment' as const, label: 'Equipment AMC & Calibration', icon: <Wrench className="w-3.5 h-3.5" /> },
    { id: 'iot' as const, label: 'Smart Facility IoT & Soft Water', icon: <Activity className="w-3.5 h-3.5" /> },
    { id: 'acoustics' as const, label: 'Acoustics & Kashmiri Silk Rugs', icon: <Volume2 className="w-3.5 h-3.5" /> },
    { id: 'ambience' as const, label: 'Ambience & Circadian Lighting', icon: <Sun className="w-3.5 h-3.5" /> },
    { id: 'messaging' as const, label: 'WhatsApp CRM Automation', icon: <MessageSquare className="w-3.5 h-3.5" /> },
    { id: 'sentiment' as const, label: 'Guest Sentiment & NPS', icon: <Heart className="w-3.5 h-3.5" /> },
    { id: 'payroll' as const, label: 'Specialist Commission Slips', icon: <DollarSign className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="space-y-6 text-xs animate-fadeIn">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#8C2D4A] via-[#702139] to-stone-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-white/20 text-white">
            Salon Floor Operations Desk
          </span>
          <h2 className="font-serif text-2xl font-bold text-white">
            Indiranagar 100ft Flagship Operations Suite
          </h2>
          <p className="text-xs text-stone-200">
            Director: Rajesh Kumar • 12 Styling Stations, 4 Private Suites, 18 On-Floor Specialists
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="text-white border-white/30 hover:bg-white/10"
            leftIcon={<Zap className="w-3.5 h-3.5 text-amber-400" />}
            onClick={() => setIsEmergencyDispatchOpen(true)}
          >
            Relief Dispatch
          </Button>

          <Button
            variant="outline"
            size="sm"
            className="text-white border-white/30 hover:bg-white/10"
            leftIcon={<Calculator className="w-3.5 h-3.5" />}
            onClick={() => setIsDayEndModalOpen(true)}
          >
            Day-End Float Lock
          </Button>

          <Button
            variant="gold"
            size="sm"
            leftIcon={<Plus className="w-3.5 h-3.5" />}
            onClick={() => setIsRegisterStaffOpen(true)}
          >
            Enroll Specialist
          </Button>
        </div>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab 1: Floor Occupancy */}
      {activeTab === 'floor' && <FloorManagementView />}

      {/* Tab 2: Visual Gantt Scheduler */}
      {activeTab === 'gantt' && <VisualGanttScheduler />}

      {/* Tab 3: Staff Rosters */}
      {activeTab === 'staff' && (
        <div className="space-y-6">
          <StaffRosterView staffMembers={staffList} />
        </div>
      )}

      {/* Tab 3.5: Staff Shift Swaps & Marketplace */}
      {activeTab === 'shiftswaps' && <ShiftSwapMarketplaceView />}

      {/* Tab 4: Inventory */}
      {activeTab === 'inventory' && (
        <div className="space-y-6">
          <InventoryDashboardView
            products={EXPANDED_RETAIL_PRODUCTS}
            onCreatePO={() => setIsPOModalOpen(true)}
          />
          <BatchExpiryTracker />
        </div>
      )}

      {/* Tab 5: Inter-Branch Stock Transfers */}
      {activeTab === 'transfers' && <StockTransferManager />}

      {/* Tab 5.5: Global Brand Consignments */}
      {activeTab === 'partnerships' && <BrandPartnershipHubSuite />}

      {/* Tab 6: Equipment */}
      {activeTab === 'equipment' && (
        <EquipmentManagerView
          onLogMaintenance={(dev) => setMaintenanceDevice(dev)}
        />
      )}

      {/* Tab 6.2: Smart Facility IoT & Soft Water */}
      {activeTab === 'iot' && <SanctuaryIotFacilitySuite />}

      {/* Tab 6.3: Acoustics & Kashmiri Silk Rugs */}
      {activeTab === 'acoustics' && <SanctuaryAcousticsMaintenanceSuite />}

      {/* Tab 6.5: Ambience & Circadian Lighting */}
      {activeTab === 'ambience' && <EnvironmentalAmbienceSuite />}

      {/* Tab 6.6: WhatsApp CRM Automation */}
      {activeTab === 'messaging' && <OmnichannelMessagingAutomationSuite />}

      {/* Tab 6.7: Guest Experience Sentiment & NPS */}
      {activeTab === 'sentiment' && <GuestExperienceSentimentSuite />}

      {/* Tab 7: Payroll & Commissions */}
      {activeTab === 'payroll' && (
        <StaffCommissionReport staffMembers={staffList} />
      )}

      {/* Modals */}
      {isDayEndModalOpen && (
        <DayEndFloatClosingModal
          isOpen={isDayEndModalOpen}
          onClose={() => setIsDayEndModalOpen(false)}
        />
      )}

      {/* Modals */}
      {isRegisterStaffOpen && (
        <StaffRegistrationModal
          isOpen={isRegisterStaffOpen}
          onClose={() => setIsRegisterStaffOpen(false)}
          onRegister={(newStaff) => setStaffList([...staffList, newStaff])}
        />
      )}

      {isPOModalOpen && (
        <PurchaseOrderModal
          isOpen={isPOModalOpen}
          onClose={() => setIsPOModalOpen(false)}
          onPlaceOrder={(po) => {
            alert(`Purchase Order #${po.poNumber} transmitted to vendor!`);
          }}
        />
      )}

      {maintenanceDevice && (
        <MaintenanceLogModal
          isOpen={!!maintenanceDevice}
          onClose={() => setMaintenanceDevice(null)}
          equipment={maintenanceDevice}
          onSaveLog={(updated) => {
            alert(`Calibration log updated for ${updated.name}!`);
            setMaintenanceDevice(null);
          }}
        />
      )}

      {isEmergencyDispatchOpen && (
        <EmergencyReliefDispatchModal
          isOpen={isEmergencyDispatchOpen}
          onClose={() => setIsEmergencyDispatchOpen(false)}
        />
      )}
    </div>
  );
};
