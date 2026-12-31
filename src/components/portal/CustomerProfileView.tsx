import React from 'react';
import { CustomerProfileDetailed } from '../../types/customer';
import { formatINR, formatHumanDate, maskPhoneNumber } from '../../utils/formatters';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Sparkles,
  ShieldCheck,
  CreditCard,
  Heart,
  Gift,
  Clock,
  Edit,
  Scissors,
} from 'lucide-react';

export interface CustomerProfileViewProps {
  customer: CustomerProfileDetailed;
  onEditClick?: () => void;
  onBookAppointmentClick?: () => void;
  onViewVouchersClick?: () => void;
}

export const CustomerProfileView: React.FC<CustomerProfileViewProps> = ({
  customer,
  onEditClick,
  onBookAppointmentClick,
  onViewVouchersClick,
}) => {
  return (
    <div className="space-y-6 text-xs">
      {/* Hero Guest Profile Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#FAF7F2] via-white to-amber-50 border border-[#E8DFC8] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs">
        <div className="flex items-center gap-4">
          <img
            src={customer.avatar}
            alt={customer.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-[#E8DFC8] shadow-xs"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-serif font-bold text-2xl text-stone-900">{customer.name}</h3>
              <Badge variant="gold" size="sm" withDot>
                {customer.membership?.tier || 'Standard'}
              </Badge>
            </div>
            <p className="text-xs text-stone-500 flex items-center gap-3">
              <span>Home Sanctuary: <strong>{customer.homeBranchName}</strong></span>
              <span>•</span>
              <span>Client since {formatHumanDate(customer.registeredSince)}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onEditClick && (
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Edit className="w-4 h-4" />}
              onClick={onEditClick}
            >
              Edit Profile
            </Button>
          )}
          {onBookAppointmentClick && (
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Scissors className="w-4 h-4" />}
              onClick={onBookAppointmentClick}
            >
              Book Treatment
            </Button>
          )}
        </div>
      </div>

      {/* Profile Details & Membership Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Contact Info */}
        <div className="p-4 rounded-2xl bg-white border border-[#E8DFC8] space-y-2.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
            Verified Contact Details
          </span>
          <div className="space-y-2 pt-1 text-stone-700">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#8C2D4A]" />
              <span className="font-mono font-bold">{customer.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-stone-400" />
              <span>{customer.email}</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5" />
              <span>{customer.address} (PIN: {customer.pincode})</span>
            </div>
            {customer.emergencyContactName && (
              <div className="pt-2 border-t border-stone-100 text-[11px] text-stone-500">
                Emergency: <strong>{customer.emergencyContactName}</strong> ({customer.emergencyContactPhone})
              </div>
            )}
          </div>
        </div>

        {/* Membership & Savings */}
        <div className="p-4 rounded-2xl bg-white border border-[#E8DFC8] space-y-2.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
            Aura Privilege Membership
          </span>
          <div className="space-y-1.5 pt-1 text-stone-700">
            <div className="flex justify-between">
              <span className="text-stone-500">Active Tier:</span>
              <strong className="text-stone-900 font-bold">{customer.membership?.tier}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Reward Multiplier:</span>
              <strong className="text-stone-900">{customer.membership?.pointsMultiplier}x Points</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Annual Savings:</span>
              <strong className="text-emerald-700 font-bold">
                {formatINR(customer.membership?.totalSavedToDate || 0)}
              </strong>
            </div>
            <div className="pt-2 border-t border-stone-100 text-[10px] text-stone-400">
              Valid until: {formatHumanDate(customer.membership?.expiryDate || '')}
            </div>
          </div>
        </div>

        {/* Rewards & Vouchers */}
        <div className="p-4 rounded-2xl bg-white border border-[#E8DFC8] space-y-2.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
            Rewards & Gift Wallet
          </span>
          <div className="space-y-1.5 pt-1 text-stone-700">
            <div className="flex justify-between">
              <span className="text-stone-500">Reward Points:</span>
              <strong className="text-[#8C2D4A] font-serif text-base">
                {customer.loyaltyWallet?.totalPoints || 0} pts
              </strong>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Cash Value:</span>
              <strong className="text-stone-900">
                {formatINR(customer.loyaltyWallet?.pointsValueInINR || 0)}
              </strong>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Active Gift Cards:</span>
              <strong>{customer.activeGiftVouchers?.length || 0} on file</strong>
            </div>
            {onViewVouchersClick && (
              <div className="pt-2 border-t border-stone-100">
                <button
                  onClick={onViewVouchersClick}
                  className="text-xs text-[#8C2D4A] hover:underline font-bold"
                >
                  View Digital Vouchers →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
