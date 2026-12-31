import React, { useState, useMemo } from 'react';
import { BridalGuestAllocation } from '../../data/bridalData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Users,
  Plus,
  Trash2,
  Sparkles,
  Scissors,
  Clock,
  Building2,
  Check,
  Percent,
  FileCheck,
  Send
} from 'lucide-react';

export interface BridalPartyPackageBuilderProps {
  onGenerateContractProposal?: (summary: any) => void;
}

const AVAILABLE_BRIDAL_SERVICES = [
  { id: 'srv-airbrush-bridal', name: 'HD Airbrush Bridal Makeup & Trial', price: 28000, duration: 180, role: 'Senior Bridal Couturier' },
  { id: 'srv-saree-drape-art', name: 'Artisanal Silk Saree Draping & Jewelry Setting', price: 4500, duration: 45, role: 'Senior Bridal Couturier' },
  { id: 'srv-hair-braid-couture', name: 'Traditional South Indian Braid with Fresh Mogra Flowers', price: 8500, duration: 60, role: 'Creative Hair Director' },
  { id: 'srv-reception-glam', name: 'Evening Reception Glamour & Contoured Glow', price: 9500, duration: 60, role: 'Senior Aesthetician' },
  { id: 'srv-groom-royal', name: 'Royal Groom Beard Sculpting, Scalp Energizer & Hydra Glow', price: 7500, duration: 75, role: 'Wellness & Spa Director' },
  { id: 'srv-bridesmaid-hair', name: 'Bridesmaid Textured Hollywood Waves & Soft Glam', price: 6500, duration: 45, role: 'Creative Hair Director' },
  { id: 'srv-lehenga-pleat', name: 'Designer Lehenga Dupatta Pinning & Draping', price: 2000, duration: 25, role: 'Senior Bridal Couturier' },
  { id: 'srv-mani-gelish', name: 'Russian Dry Manicure & Swarovski Crystals Accent', price: 2800, duration: 50, role: 'Senior Nail Artist' },
];

export const BridalPartyPackageBuilder: React.FC<BridalPartyPackageBuilderProps> = ({
  onGenerateContractProposal,
}) => {
  const [weddingDate, setWeddingDate] = useState('2026-10-18');
  const [venueName, setVenueName] = useState('The Leela Palace, Bengaluru');
  const [selectedSuite, setSelectedSuite] = useState<string>('Imperial Gold Royal Suite');
  const [isOnLocation, setIsOnLocation] = useState(false);
  const [earlyBirdDiscountPercent, setEarlyBirdDiscountPercent] = useState(10);

  const [guests, setGuests] = useState<BridalGuestAllocation[]>([
    {
      id: 'g-1',
      guestName: 'Ananya Reddy',
      relationshipToBride: 'Bride',
      phone: '+91 98450 44321',
      selectedServices: [
        { serviceId: 'srv-airbrush-bridal', serviceName: 'HD Airbrush Bridal Makeup & Trial', priceINR: 28000, durationMinutes: 180, assignedSpecialistId: 'u-staff-04', assignedSpecialistName: 'Meera Sengupta' },
        { serviceId: 'srv-saree-drape-art', serviceName: 'Artisanal Silk Saree Draping', priceINR: 4500, durationMinutes: 45, assignedSpecialistId: 'u-staff-04', assignedSpecialistName: 'Meera Sengupta' },
        { serviceId: 'srv-hair-braid-couture', serviceName: 'Traditional Braid with Mogra Flowers', priceINR: 8500, durationMinutes: 60, assignedSpecialistId: 'u-staff-02', assignedSpecialistName: 'Kavita Nair' },
      ],
      sareeDrapingRequired: true,
      suiteAssigned: 'Imperial Gold Royal Suite',
      totalAmountINR: 41000,
    },
    {
      id: 'g-2',
      guestName: 'Lakshmi Reddy',
      relationshipToBride: 'Mother of the Bride',
      phone: '+91 98450 44320',
      selectedServices: [
        { serviceId: 'srv-reception-glam', serviceName: 'Evening Reception Glamour', priceINR: 9500, durationMinutes: 60, assignedSpecialistId: 'u-staff-04', assignedSpecialistName: 'Meera Sengupta' },
        { serviceId: 'srv-saree-drape-art', serviceName: 'Traditional Saree Draping', priceINR: 2500, durationMinutes: 30, assignedSpecialistId: 'u-staff-04', assignedSpecialistName: 'Meera Sengupta' },
      ],
      sareeDrapingRequired: true,
      suiteAssigned: 'Imperial Gold Royal Suite',
      totalAmountINR: 12000,
    },
  ]);

  // Guest adding form state
  const [newGuestName, setNewGuestName] = useState('');
  const [newGuestRole, setNewGuestRole] = useState<BridalGuestAllocation['relationshipToBride']>('Sister / Bridesmaid');
  const [newGuestPhone, setNewGuestPhone] = useState('');
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(['srv-bridesmaid-hair']);

  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuestName.trim()) return;

    const matchedServices = AVAILABLE_BRIDAL_SERVICES.filter((s) => selectedServiceIds.includes(s.id)).map((s) => ({
      serviceId: s.id,
      serviceName: s.name,
      priceINR: s.price,
      durationMinutes: s.duration,
      assignedSpecialistId: 'u-staff-auto',
      assignedSpecialistName: s.role,
    }));

    const total = matchedServices.reduce((sum, s) => sum + s.priceINR, 0);

    const newGuest: BridalGuestAllocation = {
      id: `g-${Date.now()}`,
      guestName: newGuestName,
      relationshipToBride: newGuestRole,
      phone: newGuestPhone || '+91 98000 00000',
      selectedServices: matchedServices,
      sareeDrapingRequired: selectedServiceIds.includes('srv-saree-drape-art') || selectedServiceIds.includes('srv-lehenga-pleat'),
      suiteAssigned: selectedSuite,
      totalAmountINR: total,
    };

    setGuests([...guests, newGuest]);
    setNewGuestName('');
    setNewGuestPhone('');
    setSelectedServiceIds(['srv-bridesmaid-hair']);
  };

  const handleRemoveGuest = (id: string) => {
    setGuests(guests.filter((g) => g.id !== id));
  };

  // Pricing calculations
  const financialSummary = useMemo(() => {
    const servicesSubtotal = guests.reduce((sum, g) => sum + g.totalAmountINR, 0);
    const onLocationFee = isOnLocation ? 15000 : 0;
    const grossSubtotal = servicesSubtotal + onLocationFee;
    const discountAmount = Math.round((grossSubtotal * earlyBirdDiscountPercent) / 100);
    const taxableAmount = grossSubtotal - discountAmount;
    const gstAmount = Math.round(taxableAmount * 0.18);
    const grandTotal = taxableAmount + gstAmount;

    return {
      servicesSubtotal,
      onLocationFee,
      grossSubtotal,
      discountAmount,
      taxableAmount,
      gstAmount,
      grandTotal,
      tokenDeposit25: Math.round(grandTotal * 0.25),
      trialDeposit50: Math.round(grandTotal * 0.50),
      balanceFinal25: Math.round(grandTotal * 0.25),
    };
  }, [guests, isOnLocation, earlyBirdDiscountPercent]);

  const handleGenerateProposal = () => {
    const proposal = {
      weddingDate,
      venueName,
      selectedSuite,
      isOnLocation,
      guests,
      financialSummary,
    };
    onGenerateContractProposal?.(proposal);
    alert('Bridal party contract proposal created! Ready for manager counter-signature.');
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-[#8C2D4A]" />
            Bridal Party & Multi-Guest Package Builder
          </h3>
          <p className="text-stone-500 mt-1">
            Configure concurrent suite bookings, specialist allocations, and group rates for bride & wedding entourage.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="gold" size="sm">
            {guests.length} Entourage Members
          </Badge>
        </div>
      </div>

      {/* Wedding Coordinates & Suite Selector */}
      <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Muhurtham / Wedding Date
          </label>
          <input
            type="date"
            value={weddingDate}
            onChange={(e) => setWeddingDate(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-stone-800 text-xs focus:ring-1 focus:ring-[#8C2D4A]"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Wedding Venue / Sanctuary
          </label>
          <input
            type="text"
            value={venueName}
            onChange={(e) => setVenueName(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-stone-800 text-xs focus:ring-1 focus:ring-[#8C2D4A]"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Dedicated Bridal Suite
          </label>
          <select
            value={selectedSuite}
            onChange={(e) => setSelectedSuite(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-stone-800 text-xs focus:ring-1 focus:ring-[#8C2D4A]"
          >
            <option value="Imperial Gold Royal Suite">Imperial Gold Royal Suite (Indiranagar)</option>
            <option value="Lavelle Diamond Penthouse">Lavelle Diamond Penthouse Suite</option>
            <option value="Floral Rose Sanctuary">Floral Rose Sanctuary (Whitefield)</option>
            <option value="On-Location Luxury Vanity Truck">On-Location Luxury Mobile Vanity Suite</option>
          </select>
        </div>
      </div>

      {/* Guest Roster Table */}
      <div className="space-y-3">
        <h4 className="font-serif font-bold text-sm text-stone-900 flex items-center justify-between">
          <span>Registered Party Members ({guests.length})</span>
          <span className="text-[11px] text-stone-500 font-normal">Individual specialist schedules mapped automatically</span>
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#E8DFC8]">
          <table className="w-full text-left">
            <thead className="bg-[#FAF7F2] text-stone-700 font-serif border-b border-[#E8DFC8]">
              <tr>
                <th className="p-3">Guest & Role</th>
                <th className="p-3">Services Chosen</th>
                <th className="p-3">Draping</th>
                <th className="p-3">Assigned Suite</th>
                <th className="p-3 text-right">Service Cost</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3EDE2]">
              {guests.map((guest) => (
                <tr key={guest.id} className="hover:bg-stone-50/50">
                  <td className="p-3">
                    <strong className="text-stone-900 block">{guest.guestName}</strong>
                    <span className="text-[10px] text-stone-400 block font-sans">
                      {guest.relationshipToBride} • {guest.phone}
                    </span>
                  </td>

                  <td className="p-3">
                    <div className="space-y-1">
                      {guest.selectedServices.map((srv, idx) => (
                        <div key={idx} className="flex items-center gap-1 text-[11px] text-stone-700">
                          <Scissors className="w-3 h-3 text-[#8C2D4A]" />
                          <span>{srv.serviceName}</span>
                          <span className="text-stone-400 font-mono text-[10px]">
                            ({srv.durationMinutes}m)
                          </span>
                        </div>
                      ))}
                    </div>
                  </td>

                  <td className="p-3">
                    {guest.sareeDrapingRequired ? (
                      <Badge variant="gold" size="xs">
                        Silk Saree Pleated
                      </Badge>
                    ) : (
                      <span className="text-stone-400 text-[11px]">N/A</span>
                    )}
                  </td>

                  <td className="p-3 text-stone-600 text-[11px]">
                    <span className="flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                      {guest.suiteAssigned}
                    </span>
                  </td>

                  <td className="p-3 text-right font-mono font-bold text-stone-900 text-xs">
                    {formatINR(guest.totalAmountINR)}
                  </td>

                  <td className="p-3 text-center">
                    {guest.relationshipToBride !== 'Bride' && (
                      <button
                        onClick={() => handleRemoveGuest(guest.id)}
                        className="p-1 text-stone-400 hover:text-rose-600 rounded transition-colors cursor-pointer"
                        title="Remove from entourage"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add New Entourage Member Form */}
      <form onSubmit={handleAddGuest} className="p-4 rounded-xl bg-stone-50 border border-[#E8DFC8] space-y-3">
        <h5 className="font-bold text-stone-800 text-xs flex items-center gap-1.5">
          <Plus className="w-4 h-4 text-[#8C2D4A]" />
          Add Another Guest to Entourage
        </h5>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-[10px] font-bold text-stone-600 mb-1">
              Guest Name *
            </label>
            <input
              type="text"
              required
              value={newGuestName}
              onChange={(e) => setNewGuestName(e.target.value)}
              placeholder="e.g. Dr. Radhika Rao"
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-stone-800 text-xs focus:ring-1 focus:ring-[#8C2D4A]"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-stone-600 mb-1">
              Relationship to Bride *
            </label>
            <select
              value={newGuestRole}
              onChange={(e) => setNewGuestRole(e.target.value as any)}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-stone-800 text-xs focus:ring-1 focus:ring-[#8C2D4A]"
            >
              <option value="Mother of the Groom">Mother of the Groom</option>
              <option value="Sister / Bridesmaid">Sister / Bridesmaid</option>
              <option value="Maid of Honor">Maid of Honor</option>
              <option value="Groom">Groom (Groom Styling)</option>
              <option value="Family Guest">Close Family Guest</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-stone-600 mb-1">
              Mobile Contact
            </label>
            <input
              type="tel"
              value={newGuestPhone}
              onChange={(e) => setNewGuestPhone(e.target.value)}
              placeholder="+91 98000 00000"
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-stone-800 text-xs focus:ring-1 focus:ring-[#8C2D4A]"
            />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-stone-600 mb-1">
            Select Ritual Services for this Guest
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
            {AVAILABLE_BRIDAL_SERVICES.map((srv) => {
              const isSelected = selectedServiceIds.includes(srv.id);
              return (
                <button
                  type="button"
                  key={srv.id}
                  onClick={() => {
                    if (isSelected) {
                      setSelectedServiceIds(selectedServiceIds.filter((id) => id !== srv.id));
                    } else {
                      setSelectedServiceIds([...selectedServiceIds, srv.id]);
                    }
                  }}
                  className={`p-2 rounded-lg border text-left text-[11px] transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#8C2D4A]/10 border-[#8C2D4A] text-[#8C2D4A] font-bold'
                      : 'bg-white border-[#E8DFC8] text-stone-700 hover:border-stone-400'
                  }`}
                >
                  <div className="truncate">{srv.name}</div>
                  <div className="text-[10px] font-mono mt-0.5 opacity-80">
                    {formatINR(srv.price)} ({srv.duration}m)
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button variant="outline" size="sm" type="submit">
            Add to Bridal Entourage
          </Button>
        </div>
      </form>

      {/* Financial & GST Ledger */}
      <div className="p-5 rounded-2xl bg-stone-900 text-white space-y-4">
        <div className="flex items-center justify-between border-b border-stone-800 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span className="font-serif font-bold text-sm text-[#D4AF37]">
              Bridal Entourage Package Quotation & GST Ledger
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={isOnLocation}
                onChange={(e) => setIsOnLocation(e.target.checked)}
                className="rounded text-[#8C2D4A] focus:ring-0 cursor-pointer"
              />
              <span>Outstation / Luxury Hotel Call-Out (₹15,000)</span>
            </label>

            <div className="flex items-center gap-1">
              <span>Group Discount:</span>
              <select
                value={earlyBirdDiscountPercent}
                onChange={(e) => setEarlyBirdDiscountPercent(Number(e.target.value))}
                className="bg-stone-800 text-white rounded px-2 py-0.5 border border-stone-700 text-xs"
              >
                <option value="0">0%</option>
                <option value="10">10% (Early Bird)</option>
                <option value="15">15% (VIP Royal Entourage)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="space-y-0.5">
            <span className="text-stone-400 text-[10px] uppercase font-bold">Services Subtotal</span>
            <div className="font-mono text-base font-bold">{formatINR(financialSummary.servicesSubtotal)}</div>
          </div>

          <div className="space-y-0.5">
            <span className="text-stone-400 text-[10px] uppercase font-bold">Group Savings</span>
            <div className="font-mono text-base font-bold text-emerald-400">
              -{formatINR(financialSummary.discountAmount)}
            </div>
          </div>

          <div className="space-y-0.5">
            <span className="text-stone-400 text-[10px] uppercase font-bold">GST @ 18% (SAC 999721)</span>
            <div className="font-mono text-base font-bold text-amber-400">{formatINR(financialSummary.gstAmount)}</div>
          </div>

          <div className="space-y-0.5">
            <span className="text-stone-400 text-[10px] uppercase font-bold">Net Payable Package</span>
            <div className="font-mono text-lg font-bold text-[#D4AF37]">{formatINR(financialSummary.grandTotal)}</div>
          </div>
        </div>

        {/* Milestone Payment Tranches */}
        <div className="pt-3 border-t border-stone-800 flex flex-wrap items-center justify-between gap-4 text-[11px]">
          <div className="flex items-center gap-4 text-stone-300">
            <span>Tranche 1 (25% Token): <strong>{formatINR(financialSummary.tokenDeposit25)}</strong></span>
            <span>Tranche 2 (50% Trial Run): <strong>{formatINR(financialSummary.trialDeposit50)}</strong></span>
            <span>Tranche 3 (25% Morning-of): <strong>{formatINR(financialSummary.balanceFinal25)}</strong></span>
          </div>

          <Button
            variant="gold"
            size="sm"
            leftIcon={<FileCheck className="w-4 h-4" />}
            onClick={handleGenerateProposal}
          >
            Generate Legal Bridal Contract
          </Button>
        </div>
      </div>
    </div>
  );
};
