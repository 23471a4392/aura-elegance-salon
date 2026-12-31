import React, { useState } from 'react';
import { AppointmentDetailed } from '../../types/appointment';
import { StaffMemberDetailed } from '../../types/staff';
import { CustomerProfileDetailed } from '../../types/customer';
import { StaffAttendanceManager } from '../attendance/StaffAttendanceManager';
import { LeaveManagementModal } from '../attendance/LeaveManagementModal';
import { ConsultationIntakeModal } from '../consultation/ConsultationIntakeModal';
import { HairDiagnosticsModal } from '../consultation/HairDiagnosticsModal';
import { PatchTestCertificationModal } from '../consultation/PatchTestCertificationModal';
import { DiagnosticFaceScanModal } from '../consultation/DiagnosticFaceScanModal';
import { CustomerFeedbackFormModal } from '../feedback/CustomerFeedbackFormModal';
import { TrichologyLabSuite } from '../trichology/TrichologyLabSuite';
import { InformedConsentWaiverModal } from '../consultation/InformedConsentWaiverModal';
import { PrePostCareInstructionView } from '../consultation/PrePostCareInstructionView';
import { NailStudioSuite } from '../nail/NailStudioSuite';
import { ArtistryAcademySuite } from '../academy/ArtistryAcademySuite';
import { ArtisanalApothecaryLabSuite } from '../apothecary/ArtisanalApothecaryLabSuite';
import { SkinAgeingProgressionSuite } from '../morph/SkinAgeingProgressionSuite';
import { HauteCrystallographyStudioSuite } from '../crystallography/HauteCrystallographyStudioSuite';
import { ClinicalMicrobiomeTrichogramSuite } from '../trichogram/ClinicalMicrobiomeTrichogramSuite';
import { MASTER_APPOINTMENTS_DATA } from '../../data/appointmentsData';
import { MASTER_CUSTOMER_PROFILES } from '../../data/customerProfilesData';
import { MASTER_STAFF_MEMBERS } from '../../data/staffData';
import { MASTER_CUSTOMER_REVIEWS } from '../../data/reviewsAndFeedbackData';
import { Tabs } from '../ui/Tabs';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR, formatHumanDate } from '../../utils/formatters';
import {
  Scissors,
  Calendar,
  Clock,
  Sparkles,
  Award,
  Star,
  CheckCircle2,
  ShieldAlert,
  Play,
  Check,
  FileText,
  FlaskConical,
  FileCheck,
  ShieldCheck,
  GraduationCap,
  Leaf,
  Layers,
  Gem,
  Microscope,
} from 'lucide-react';

export interface SpecialistStationSuiteProps {
  specialistId?: string;
}

export const SpecialistStationSuite: React.FC<SpecialistStationSuiteProps> = ({
  specialistId = 'u-beautician-kavita',
}) => {
  const currentSpecialist =
    MASTER_STAFF_MEMBERS.find((s) => s.id === specialistId) || MASTER_STAFF_MEMBERS[1];

  const [activeTab, setActiveTab] = useState<
    'queue' | 'attendance' | 'diagnostics' | 'progression' | 'trichology' | 'microbiome' | 'nails' | 'crystals' | 'apothecary' | 'consent' | 'aftercare' | 'academy' | 'reviews'
  >('queue');
  const [appointments, setAppointments] = useState<AppointmentDetailed[]>(MASTER_APPOINTMENTS_DATA);
  const [activeTimerAptId, setActiveTimerAptId] = useState<string | null>(null);
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [isPatchTestModalOpen, setIsPatchTestModalOpen] = useState(false);
  const [isHairDiagOpen, setIsHairDiagOpen] = useState(false);
  const [isFaceScanOpen, setIsFaceScanOpen] = useState(false);
  const [isConsentModalOpen, setIsConsentModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerProfileDetailed | null>(
    MASTER_CUSTOMER_PROFILES[0]
  );

  const myAppointments = appointments.filter(
    (a) => a.primarySpecialistId === currentSpecialist.id
  );

  const tabs = [
    { id: 'queue' as const, label: `Today's Appointments Queue (${myAppointments.length})`, icon: <Calendar className="w-3.5 h-3.5" /> },
    { id: 'diagnostics' as const, label: 'Clinical Hair & Skin Charts', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'progression' as const, label: 'Canfield Skin Ageing Timeline', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'trichology' as const, label: 'Color Chemistry & Trichology Lab', icon: <FlaskConical className="w-3.5 h-3.5" /> },
    { id: 'microbiome' as const, label: 'Scalp Microbiome & Trichogram', icon: <Microscope className="w-3.5 h-3.5" /> },
    { id: 'apothecary' as const, label: 'Fresh Botanical Apothecary', icon: <Leaf className="w-3.5 h-3.5" /> },
    { id: 'nails' as const, label: 'Russian Nails & Podology', icon: <Scissors className="w-3.5 h-3.5" /> },
    { id: 'crystals' as const, label: 'Swarovski Crystallography & Claws', icon: <Gem className="w-3.5 h-3.5" /> },
    { id: 'consent' as const, label: 'Aesthetic Safety Waivers', icon: <FileCheck className="w-3.5 h-3.5" /> },
    { id: 'aftercare' as const, label: 'Pre & Post-Care Directives', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { id: 'academy' as const, label: 'Artistry Academy & CEU Matrix', icon: <GraduationCap className="w-3.5 h-3.5" /> },
    { id: 'attendance' as const, label: 'Shift & Biometrics', icon: <Clock className="w-3.5 h-3.5" /> },
    { id: 'reviews' as const, label: 'Guest Ratings & Feedback', icon: <Star className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="space-y-6 text-xs animate-fadeIn">
      {/* Specialist Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-stone-900 via-[#702139] to-[#8C2D4A] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg">
        <div className="flex items-center gap-4">
          <img
            src={currentSpecialist.avatar}
            alt={currentSpecialist.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-[#D4AF37] shadow-md"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="font-serif text-2xl font-bold text-white">
                {currentSpecialist.name}
              </h2>
              <Badge variant="gold" size="xs">
                {currentSpecialist.designation}
              </Badge>
            </div>
            <p className="text-xs text-stone-200">
              Sanctuary: <strong>{currentSpecialist.branchName}</strong> • Specialization: {currentSpecialist.specializations?.join(', ') || currentSpecialist.specialization || 'Clinical Specialist'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-center">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase font-bold text-stone-300 block">Today's Completed</span>
            <strong className="text-lg font-bold text-white">3 Guests</strong>
          </div>
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase font-bold text-stone-300 block">MTD Commission</span>
            <strong className="text-lg font-bold text-[#D4AF37]">₹38,400</strong>
          </div>
        </div>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab 1: Queue */}
      {activeTab === 'queue' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-base text-stone-900">
              Scheduled Guest Sessions for Today
            </h3>
            <span className="text-stone-500">
              {myAppointments.length} guests allocated to your station
            </span>
          </div>

          <div className="space-y-3">
            {myAppointments.map((apt) => {
              const isRunning = activeTimerAptId === apt.id;

              return (
                <div
                  key={apt.id}
                  className={`p-5 rounded-2xl border transition-all space-y-3 ${
                    isRunning
                      ? 'bg-rose-50/50 border-rose-300 shadow-sm'
                      : 'bg-white border-[#E8DFC8]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-[#F3EDE2] pb-3">
                    <div>
                      <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                        {apt.bookingReferenceNumber}
                      </span>
                      <h4 className="font-bold text-sm text-stone-900 mt-0.5">
                        {apt.customerName} ({apt.customerPhone})
                      </h4>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs text-stone-700 bg-[#FAF7F2] px-2.5 py-1 rounded-lg border border-[#E8DFC8]">
                        {apt.overallStartTime} – {apt.overallEndTime}
                      </span>
                      <Badge variant={apt.status === 'service_completed' ? 'success' : 'warning'} size="xs">
                        {apt.status.replace(/_/g, ' ')}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">
                      Treatments to Administer:
                    </span>
                    {apt.serviceItems?.map((s, idx) => (
                      <div key={idx} className="flex justify-between text-stone-800 text-xs">
                        <span>• {s.serviceName}</span>
                        <span className="font-mono text-stone-500">{s.durationMinutes} mins</span>
                      </div>
                    ))}
                  </div>

                  {/* Specialist Action Toolbar */}
                  <div className="pt-3 border-t border-[#F3EDE2] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="xs"
                        leftIcon={<FileText className="w-3.5 h-3.5 text-[#8C2D4A]" />}
                        onClick={() => setIsHairDiagOpen(true)}
                      >
                        Inspect Hair Chart
                      </Button>
                      <Button
                        variant="outline"
                        size="xs"
                        leftIcon={<ShieldAlert className="w-3.5 h-3.5 text-amber-600" />}
                        onClick={() => setIsPatchTestModalOpen(true)}
                      >
                        Patch Test
                      </Button>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant={isRunning ? 'danger' : 'primary'}
                        size="xs"
                        leftIcon={isRunning ? <Check className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        onClick={() => {
                          if (isRunning) {
                            setActiveTimerAptId(null);
                            alert('Session marked completed! Consumable recipe automatically depleted.');
                          } else {
                            setActiveTimerAptId(apt.id);
                          }
                        }}
                      >
                        {isRunning ? 'Complete & Deplete Consumables' : 'Begin Treatment'}
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: Shift Attendance */}
      {activeTab === 'attendance' && (
        <StaffAttendanceManager
          currentStaff={currentSpecialist}
          onApplyLeaveClick={() => setIsLeaveModalOpen(true)}
        />
      )}

      {/* Tab 3: Diagnostics */}
      {activeTab === 'diagnostics' && selectedCustomer && (
        <div className="p-6 rounded-2xl bg-white border border-[#E8DFC8] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-base text-stone-900">
              Active Client Diagnostic Dossier: {selectedCustomer.name}
            </h3>
            <div className="flex items-center gap-2">
              <Button
                variant="gold"
                size="xs"
                onClick={() => setIsFaceScanOpen(true)}
              >
                AI Multi-Spectral Face Scan
              </Button>
              <Button
                variant="outline"
                size="xs"
                onClick={() => setIsHairDiagOpen(true)}
              >
                Update Diagnostics
              </Button>
            </div>
          </div>
          <p className="text-xs text-stone-600">
            Hair Type: <strong>{selectedCustomer.consultationProfile?.hairType}</strong> • Scalp: <strong>{selectedCustomer.consultationProfile?.scalpCondition}</strong> • Allergies: {selectedCustomer.consultationProfile?.allergies?.join(', ') || 'None'}
          </p>
        </div>
      )}

      {/* Tab 3.2: Canfield Skin Ageing Timeline & Multi-Spectral Progression */}
      {activeTab === 'progression' && <SkinAgeingProgressionSuite />}

      {/* Tab 3.5: Trichology Lab */}
      {activeTab === 'trichology' && <TrichologyLabSuite />}

      {/* Tab 3.51: Scalp Microbiome & Trichogram */}
      {activeTab === 'microbiome' && <ClinicalMicrobiomeTrichogramSuite />}

      {/* Tab 3.52: Bio-Active Botanical Apothecary */}
      {activeTab === 'apothecary' && <ArtisanalApothecaryLabSuite />}

      {/* Tab 3.55: Nail Architecture & Podology */}
      {activeTab === 'nails' && <NailStudioSuite />}

      {/* Tab 3.56: Haute Swarovski Crystallography */}
      {activeTab === 'crystals' && <HauteCrystallographyStudioSuite />}

      {/* Tab 3.6: Aesthetic Safety Waivers */}
      {activeTab === 'consent' && (
        <div className="space-y-4 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-[#F3EDE2]">
            <div>
              <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#8C2D4A]" />
                Certified Medico-Aesthetic Consent Waivers
              </h3>
              <p className="text-stone-500 mt-0.5">
                Hospital-grade patient declarations for Diode Laser, Chemical Peels & Medical Facials.
              </p>
            </div>
            <Button
              variant="gold"
              size="sm"
              leftIcon={<FileCheck className="w-4 h-4" />}
              onClick={() => setIsConsentModalOpen(true)}
            >
              Execute Safety Waiver
            </Button>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
            <div className="flex items-center justify-between">
              <strong className="text-stone-900 text-sm">Waiver #WVR-LHR-2026-041 (Ananya Reddy)</strong>
              <Badge variant="success" size="xs">Active & Valid</Badge>
            </div>
            <p className="text-stone-600">
              Protocol: <strong>Alma Soprano ICE Laser Hair Reduction</strong> • Fitzpatrick: <strong>Phototype III</strong> • Negative Isotretinoin/Pregnancy Certified.
            </p>
          </div>
        </div>
      )}

      {/* Tab 3.7: Pre & Post-Care Directives */}
      {activeTab === 'aftercare' && <PrePostCareInstructionView />}

      {/* Tab 3.8: Artistry Academy & CEU Matrix */}
      {activeTab === 'academy' && <ArtistryAcademySuite />}

      {/* Tab 4: Reviews */}
      {activeTab === 'reviews' && (
        <div className="p-6 rounded-2xl bg-white border border-[#E8DFC8] space-y-3">
          <h3 className="font-serif font-bold text-base text-stone-900">
            Guest Testimonials for {currentSpecialist.name}
          </h3>
          <p className="text-xs text-stone-500">
            Verified guest rating: <strong>4.98 ★</strong> (98.4% 5-Star CSAT)
          </p>
        </div>
      )}

      {/* Modals */}
      {isLeaveModalOpen && (
        <LeaveManagementModal
          isOpen={isLeaveModalOpen}
          onClose={() => setIsLeaveModalOpen(false)}
          staffName={currentSpecialist.name}
          onApplyLeave={(l) => {
            alert('Leave application submitted to Rajesh Kumar (Manager)!');
          }}
        />
      )}

      {isPatchTestModalOpen && (
        <PatchTestCertificationModal
          isOpen={isPatchTestModalOpen}
          onClose={() => setIsPatchTestModalOpen(false)}
          customerName="Ananya Deshmukh"
          defaultSpecialistName={currentSpecialist.name}
          onSavePatchTest={(rec) => {
            alert(`Patch test #${rec.id} issued and certified!`);
          }}
        />
      )}

      {isHairDiagOpen && (
        <HairDiagnosticsModal
          isOpen={isHairDiagOpen}
          onClose={() => setIsHairDiagOpen(false)}
          customer={selectedCustomer}
          onSaveDiagnostics={(updated) => {
            setSelectedCustomer(updated);
            alert('Trichology chart updated!');
          }}
        />
      )}

      {isFaceScanOpen && (
        <DiagnosticFaceScanModal
          isOpen={isFaceScanOpen}
          onClose={() => setIsFaceScanOpen(false)}
          customerName={selectedCustomer?.name || 'Patron'}
        />
      )}

      {isConsentModalOpen && (
        <InformedConsentWaiverModal
          isOpen={isConsentModalOpen}
          onClose={() => setIsConsentModalOpen(false)}
          customerName={selectedCustomer?.name || 'Ananya Reddy'}
          onSaveWaiver={(wvr) => {
            alert(`Consent waiver #${wvr.waiverNumber} digitally certified!`);
          }}
        />
      )}
    </div>
  );
};
