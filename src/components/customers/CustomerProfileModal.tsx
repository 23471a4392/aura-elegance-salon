import React, { useState } from 'react';
import { CustomerProfileDetailed } from '../../types/customer';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Tabs } from '../ui/Tabs';
import { formatINR, formatHumanDate, maskPhoneNumber } from '../../utils/formatters';
import {
  Phone,
  Mail,
  MapPin,
  Calendar,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  Heart,
  CreditCard,
  Gift,
  Clock,
  UserCheck,
  FileText,
  Scissors,
} from 'lucide-react';

export interface CustomerProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: CustomerProfileDetailed | null;
  onBookAppointment?: (customer: CustomerProfileDetailed) => void;
  onEditProfile?: (customer: CustomerProfileDetailed) => void;
}

export const CustomerProfileModal: React.FC<CustomerProfileModalProps> = ({
  isOpen,
  onClose,
  customer,
  onBookAppointment,
  onEditProfile,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'consultation' | 'visits' | 'loyalty' | 'vouchers'>('overview');

  if (!isOpen || !customer) return null;

  const tabs = [
    { id: 'overview' as const, label: 'Overview & Membership', icon: <UserCheck className="w-3.5 h-3.5" /> },
    { id: 'consultation' as const, label: 'Skin & Hair Clinical CRM', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { id: 'visits' as const, label: `Visits (${customer.visitHistory?.length || 0})`, icon: <Calendar className="w-3.5 h-3.5" /> },
    { id: 'loyalty' as const, label: `Rewards (${customer.loyaltyWallet?.totalPoints || 0} pts)`, icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'vouchers' as const, label: `Gift Cards (${customer.activeGiftVouchers?.length || 0})`, icon: <Gift className="w-3.5 h-3.5" /> },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title={
        <div className="flex items-center gap-3.5">
          <img
            src={customer.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'}
            alt={customer.name}
            className="w-12 h-12 rounded-full object-cover border-2 border-[#E8DFC8]"
          />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-serif font-bold text-xl text-stone-900">{customer.name}</h3>
              <Badge variant="gold" size="sm" withDot>{customer.membership?.tier || 'Standard'}</Badge>
            </div>
            <p className="text-xs text-stone-500 flex items-center gap-2 mt-0.5">
              <span>Client ID: <strong className="font-mono text-stone-700">{customer.id}</strong></span>
              <span>•</span>
              <span>Home: {customer.homeBranchName}</span>
            </p>
          </div>
        </div>
      }
      footer={
        <div className="flex items-center justify-between w-full">
          <div className="text-xs text-stone-500">
            Registered Guest since <strong>{formatHumanDate(customer.registeredSince)}</strong>
          </div>
          <div className="flex items-center gap-2">
            {onEditProfile && (
              <Button variant="outline" size="sm" onClick={() => onEditProfile(customer)}>
                Edit Details
              </Button>
            )}
            {onBookAppointment && (
              <Button
                variant="primary"
                size="sm"
                leftIcon={<Scissors className="w-4 h-4" />}
                onClick={() => {
                  onClose();
                  onBookAppointment(customer);
                }}
              >
                Schedule Appointment
              </Button>
            )}
          </div>
        </div>
      }
    >
      <div className="space-y-6">
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

        {/* TAB 1: OVERVIEW & MEMBERSHIP */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Contact Info Card */}
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2.5 text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Contact Information</span>
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center gap-2 text-stone-700">
                    <Phone className="w-3.5 h-3.5 text-[#8C2D4A]" />
                    <span className="font-mono font-bold">{customer.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-stone-700">
                    <Mail className="w-3.5 h-3.5 text-stone-400" />
                    <span>{customer.email}</span>
                  </div>
                  <div className="flex items-start gap-2 text-stone-700">
                    <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5" />
                    <span>{customer.address} (PIN: {customer.pincode})</span>
                  </div>
                </div>
              </div>

              {/* Spend Analytics Card */}
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2.5 text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Salon Financial Relationship</span>
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between">
                    <span className="text-stone-500">Lifetime Spend:</span>
                    <strong className="text-stone-900 font-bold">{formatINR(customer.totalLifetimeSpendINR)}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Completed Visits:</span>
                    <strong className="text-stone-900">{customer.totalVisitsCount} appointments</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Average Ticket:</span>
                    <strong className="text-[#8C2D4A] font-bold">{formatINR(customer.averageTicketSizeINR)}</strong>
                  </div>
                </div>
              </div>

              {/* Membership Privilege Card */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#FAF7F2] to-amber-50/60 border border-[#D4AF37]/40 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">Active Tier Plan</span>
                  <Badge variant="gold" size="xs">Active</Badge>
                </div>
                <h4 className="font-serif font-bold text-base text-stone-900">{customer.membership?.tier}</h4>
                <p className="text-[11px] text-stone-600">
                  Total Privilege Savings to Date: <strong className="text-emerald-700 font-bold">{formatINR(customer.membership?.totalSavedToDate || 0)}</strong>
                </p>
                <div className="pt-2 text-[10px] text-stone-400 border-t border-[#E8DFC8]">
                  Plan Renewal: {formatHumanDate(customer.membership?.expiryDate || '')}
                </div>
              </div>
            </div>

            {/* Internal Staff Notes */}
            {customer.internalStaffNotes && (
              <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs text-amber-900 flex items-start gap-2.5">
                <FileText className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold mb-0.5">Concierge Staff Hospitality Notes:</strong>
                  <span>{customer.internalStaffNotes}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: SKIN & HAIR CLINICAL CRM */}
        {activeTab === 'consultation' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-white border border-[#E8DFC8] space-y-3">
                <h4 className="font-serif font-bold text-sm text-stone-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#8C2D4A]" />
                  Dermal & Skin Profile
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between py-1 border-b border-stone-100">
                    <span className="text-stone-500">Skin Type:</span>
                    <strong className="text-stone-900">{customer.consultationProfile?.skinType || 'Not Assessed'}</strong>
                  </div>
                  <div>
                    <span className="text-stone-500 block mb-1">Documented Skin Concerns:</span>
                    <div className="flex flex-wrap gap-1">
                      {customer.consultationProfile?.primarySkinConcerns?.map((c, i) => (
                        <span key={i} className="px-2 py-0.5 bg-stone-100 text-stone-700 rounded-md text-[11px]">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                  {customer.consultationProfile?.allergies?.length > 0 && (
                    <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-[11px] flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>Allergies: <strong>{customer.consultationProfile.allergies.join(', ')}</strong></span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E8DFC8] space-y-3">
                <h4 className="font-serif font-bold text-sm text-stone-900 flex items-center gap-2">
                  <Scissors className="w-4 h-4 text-[#8C2D4A]" />
                  Hair & Scalp Diagnostics
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between py-1 border-b border-stone-100">
                    <span className="text-stone-500">Hair Texture:</span>
                    <strong className="text-stone-900">{customer.consultationProfile?.hairType || 'Not Assessed'}</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-stone-100">
                    <span className="text-stone-500">Scalp Condition:</span>
                    <strong className="text-stone-900">{customer.consultationProfile?.scalpCondition || 'Normal'}</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-stone-100">
                    <span className="text-stone-500">Hair Porosity:</span>
                    <strong className="text-stone-900">{customer.consultationProfile?.hairPorosity || 'Medium'}</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-stone-100">
                    <span className="text-stone-500">Last Chemical Treatment:</span>
                    <span className="text-stone-700">{customer.consultationProfile?.lastChemicalTreatmentDate || 'None'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Patch Test Records Ledger */}
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-sm text-stone-900">Clinical Patch Test Certification Records</h4>
              <div className="space-y-2">
                {customer.consultationProfile?.patchTestRecords?.length === 0 ? (
                  <p className="text-xs text-stone-400 italic">No patch test records logged yet.</p>
                ) : (
                  customer.consultationProfile?.patchTestRecords?.map((rec) => (
                    <div key={rec.id} className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-between text-xs">
                      <div>
                        <div className="font-bold text-stone-900 flex items-center gap-2">
                          <span>{rec.treatmentName}</span>
                          <Badge variant={rec.result.includes('Negative') ? 'success' : 'danger'} size="xs">
                            {rec.result}
                          </Badge>
                        </div>
                        <div className="text-[11px] text-stone-500 mt-0.5">
                          Tested on {rec.testedArea} • Certified by {rec.administeredBySpecialistName} on {formatHumanDate(rec.dateTested)}
                        </div>
                      </div>
                      <div className="text-right text-[11px] text-stone-400">
                        Valid Until: <strong className="text-stone-700">{formatHumanDate(rec.validUntil)}</strong>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: VISITS HISTORY */}
        {activeTab === 'visits' && (
          <div className="space-y-3">
            {customer.visitHistory?.length === 0 ? (
              <p className="text-xs text-stone-400 italic p-6 text-center">No past visits recorded.</p>
            ) : (
              customer.visitHistory?.map((visit) => (
                <div key={visit.id} className="p-4 rounded-2xl bg-white border border-[#E8DFC8] space-y-2.5 text-xs">
                  <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                    <div>
                      <span className="font-bold text-stone-900 text-sm">{formatHumanDate(visit.date)}</span>
                      <span className="text-stone-400 ml-2">@ {visit.branchName}</span>
                    </div>
                    <strong className="text-[#8C2D4A] font-bold text-sm">{formatINR(visit.totalBillAmount)}</strong>
                  </div>

                  <div className="space-y-1">
                    {visit.servicesTaken.map((srv, idx) => (
                      <div key={idx} className="flex justify-between text-stone-700">
                        <span>{srv.serviceName} (with {srv.beauticianName})</span>
                        <span>{formatINR(srv.pricePaid)}</span>
                      </div>
                    ))}
                  </div>

                  {visit.customerFeedbackNotes && (
                    <div className="p-2 bg-stone-50 rounded-lg text-[11px] text-stone-600 italic">
                      "{visit.customerFeedbackNotes}"
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 4: LOYALTY WALLET */}
        {activeTab === 'loyalty' && (
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-800">Available Reward Balance</span>
                <h3 className="font-serif text-3xl font-bold text-amber-950 mt-1">
                  {customer.loyaltyWallet?.totalPoints || 0} <span className="text-sm font-sans font-normal text-amber-800">Points (₹{customer.loyaltyWallet?.pointsValueInINR || 0})</span>
                </h3>
              </div>
              <div className="text-right text-xs text-amber-900 space-y-1">
                <div>Lifetime Earned: <strong>{customer.loyaltyWallet?.lifetimePointsEarned || 0} pts</strong></div>
                <div>Lifetime Redeemed: <strong>{customer.loyaltyWallet?.lifetimePointsRedeemed || 0} pts</strong></div>
              </div>
            </div>

            <h4 className="font-serif font-bold text-sm text-stone-900 pt-2">Points Transaction Ledger</h4>
            <div className="space-y-2">
              {customer.loyaltyWallet?.ledger?.map((ledg) => (
                <div key={ledg.id} className="p-3 rounded-xl bg-white border border-[#E8DFC8] flex items-center justify-between text-xs">
                  <div>
                    <strong className="text-stone-900 block">{ledg.description}</strong>
                    <span className="text-[11px] text-stone-400">{formatHumanDate(ledg.date)} • Ref: {ledg.referenceId || 'N/A'}</span>
                  </div>
                  <div className="text-right font-bold">
                    <span className={ledg.type === 'earned' || ledg.type === 'bonus' ? 'text-emerald-700' : 'text-rose-600'}>
                      {ledg.type === 'earned' || ledg.type === 'bonus' ? '+' : '-'}{ledg.points} pts
                    </span>
                    <span className="block text-[10px] text-stone-400 font-normal">Bal: {ledg.balanceAfter}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: GIFT VOUCHERS */}
        {activeTab === 'vouchers' && (
          <div className="space-y-3">
            {customer.activeGiftVouchers?.length === 0 ? (
              <p className="text-xs text-stone-400 italic p-6 text-center">No active gift vouchers on file.</p>
            ) : (
              customer.activeGiftVouchers?.map((gv) => (
                <div key={gv.id} className="p-4 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-purple-700">Digital Gift Voucher</span>
                    <h4 className="font-mono font-bold text-base text-purple-950 mt-0.5">{gv.voucherCode}</h4>
                    <p className="text-[11px] text-stone-600 mt-1">Purchased by: <strong>{gv.purchasedByCustomerName}</strong></p>
                  </div>
                  <div className="text-right">
                    <strong className="font-serif text-xl font-bold text-purple-900 block">{formatINR(gv.remainingBalance)}</strong>
                    <span className="text-[10px] text-stone-500">Expires: {formatHumanDate(gv.expiryDate)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};
