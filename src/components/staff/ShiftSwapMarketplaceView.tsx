import React, { useState } from 'react';
import { ShiftSwapRequest, SAMPLE_SHIFT_SWAPS } from '../../data/shiftSwapData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  ArrowLeftRight,
  CheckCircle2,
  Clock,
  Plus,
  AlertCircle,
  UserCheck,
  Calendar,
  XCircle
} from 'lucide-react';

export const ShiftSwapMarketplaceView: React.FC = () => {
  const [swaps, setSwaps] = useState<ShiftSwapRequest[]>(SAMPLE_SHIFT_SWAPS);
  const [isNewSwapOpen, setIsNewSwapOpen] = useState(false);

  // Form state
  const [giveUpDate, setGiveUpDate] = useState('2026-09-10');
  const [peerName, setPeerName] = useState('Deepak Verma');
  const [peerDate, setPeerDate] = useState('2026-09-12');
  const [reason, setReason] = useState('Offsite bridal assignment');

  const handleApproveSwap = (id: string) => {
    setSwaps(
      swaps.map((s) =>
        s.id === id
          ? { ...s, status: 'approved_and_rostered', managerApprovedByName: 'Rajesh Kumar (Operations Director)' }
          : s
      )
    );
    alert('Shift swap officially approved! Rosters and attendance clocking synchronized.');
  };

  const handleRejectSwap = (id: string) => {
    setSwaps(
      swaps.map((s) => (s.id === id ? { ...s, status: 'rejected' } : s))
    );
  };

  const handleCreateSwap = (e: React.FormEvent) => {
    e.preventDefault();

    const newReq: ShiftSwapRequest = {
      id: `swp-${Date.now()}`,
      requestNumber: `SWP-2026-0${swaps.length + 80}`,
      requestingStaffId: 'u-staff-current',
      requestingStaffName: 'Kavita Nair',
      requestingStaffRole: 'Creative Hair Director',
      requestingBranchName: 'Indiranagar 100ft Flagship',
      shiftToGiveUpDate: giveUpDate,
      shiftToGiveUpTime: '10:00 - 19:00',
      proposedPeerStaffId: 'u-staff-peer',
      proposedPeerStaffName: peerName,
      peerShiftDate: peerDate,
      peerShiftTime: '09:00 - 18:00',
      swapReason: reason,
      status: 'pending_manager_approval',
      urgencyLevel: 'normal',
      createdAt: new Date().toISOString(),
    };

    setSwaps([newReq, ...swaps]);
    setIsNewSwapOpen(false);
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <ArrowLeftRight className="w-5 h-5 text-[#8C2D4A]" />
              Staff Shift Swap & Coverage Marketplace
            </h3>
            <Badge variant="gold" size="xs">
              HR Roster Sync
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Facilitate voluntary peer shift trades and manager roster authorizations across styling stations and bridal call-outs.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => setIsNewSwapOpen(true)}
        >
          Request Shift Trade
        </Button>
      </div>

      {/* Swaps Table */}
      <div className="overflow-x-auto rounded-xl border border-[#E8DFC8]">
        <table className="w-full text-left">
          <thead className="bg-[#FAF7F2] text-stone-700 font-serif border-b border-[#E8DFC8]">
            <tr>
              <th className="p-3">Request No.</th>
              <th className="p-3">Originating Specialist</th>
              <th className="p-3">Shift to Relinquish</th>
              <th className="p-3">Trade Partner & Replacement</th>
              <th className="p-3">Reason</th>
              <th className="p-3 text-center">Status</th>
              <th className="p-3 text-center">Manager Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EDE2]">
            {swaps.map((swp) => (
              <tr key={swp.id} className="hover:bg-stone-50/50">
                <td className="p-3 font-mono font-bold text-[#8C2D4A]">
                  {swp.requestNumber}
                </td>

                <td className="p-3">
                  <strong className="text-stone-900 block">{swp.requestingStaffName}</strong>
                  <span className="text-[10px] text-stone-500 block">{swp.requestingStaffRole}</span>
                </td>

                <td className="p-3 font-medium text-stone-800">
                  <span className="block font-bold">{swp.shiftToGiveUpDate}</span>
                  <span className="text-[10px] text-stone-500 block font-mono">{swp.shiftToGiveUpTime}</span>
                </td>

                <td className="p-3 font-medium text-stone-800">
                  <span className="block font-bold text-[#8C2D4A]">{swp.proposedPeerStaffName}</span>
                  <span className="text-[10px] text-stone-500 block font-mono">
                    {swp.peerShiftDate} ({swp.peerShiftTime})
                  </span>
                </td>

                <td className="p-3 text-stone-600 text-[11px] max-w-[180px] truncate">
                  {swp.swapReason}
                </td>

                <td className="p-3 text-center">
                  <Badge
                    variant={swp.status === 'approved_and_rostered' ? 'success' : swp.status === 'rejected' ? 'danger' : 'warning'}
                    size="xs"
                    withDot
                  >
                    {swp.status === 'approved_and_rostered' ? 'Approved' : swp.status === 'rejected' ? 'Rejected' : 'Pending Review'}
                  </Badge>
                </td>

                <td className="p-3 text-center">
                  {swp.status === 'pending_manager_approval' ? (
                    <div className="flex items-center justify-center gap-1.5">
                      <Button
                        variant="primary"
                        size="xs"
                        leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                        onClick={() => handleApproveSwap(swp.id)}
                      >
                        Approve
                      </Button>
                      <Button
                        variant="outline"
                        size="xs"
                        leftIcon={<XCircle className="w-3.5 h-3.5 text-rose-600" />}
                        onClick={() => handleRejectSwap(swp.id)}
                      >
                        Deny
                      </Button>
                    </div>
                  ) : (
                    <span className="text-[10px] text-stone-400 font-mono">
                      {swp.managerApprovedByName ? 'Authorized' : 'Closed'}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* New Swap Modal Form */}
      {isNewSwapOpen && (
        <form onSubmit={handleCreateSwap} className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between font-bold text-stone-900 border-b border-amber-200 pb-2">
            <span>Submit Shift Trade Request</span>
            <button type="button" onClick={() => setIsNewSwapOpen(false)} className="cursor-pointer">✕</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Shift You Wish to Relinquish *
              </label>
              <input
                type="date"
                required
                value={giveUpDate}
                onChange={(e) => setGiveUpDate(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-amber-200 bg-white text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Peer Colleague Taking Shift *
              </label>
              <input
                type="text"
                required
                value={peerName}
                onChange={(e) => setPeerName(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-amber-200 bg-white text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Colleague's Shift You Will Cover *
              </label>
              <input
                type="date"
                required
                value={peerDate}
                onChange={(e) => setPeerDate(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-amber-200 bg-white text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Reason for Shift Trade *
            </label>
            <input
              type="text"
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Bridal call-out assignment in Whitefield"
              className="w-full px-3 py-1.5 rounded-lg border border-amber-200 bg-white text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-amber-200">
            <Button variant="outline" size="sm" type="button" onClick={() => setIsNewSwapOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              Submit Trade Request
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};
