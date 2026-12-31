import React, { useState } from 'react';
import {
  InterBranchStockTransfer,
  StockTransferItem,
  SAMPLE_STOCK_TRANSFERS
} from '../../data/stockTransferData';
import { LUXURY_BRANCHES } from '../../data/branchesData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { formatINR, formatHumanDate } from '../../utils/formatters';
import {
  Truck,
  ArrowRight,
  Plus,
  CheckCircle2,
  AlertCircle,
  Package,
  Building2,
  FileCheck,
  Search,
  Eye
} from 'lucide-react';

export const StockTransferManager: React.FC = () => {
  const [transfers, setTransfers] = useState<InterBranchStockTransfer[]>(SAMPLE_STOCK_TRANSFERS);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedTransfer, setSelectedTransfer] = useState<InterBranchStockTransfer | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // New transfer form state
  const [sourceBranch, setSourceBranch] = useState('branch-blr-indiranagar');
  const [destBranch, setDestBranch] = useState('branch-blr-lavelle');
  const [transitVehicle, setTransitVehicle] = useState('KA-03-MM-1420 (Aura Logistics Van)');
  const [driverName, setDriverName] = useState('Ramesh Gowda');
  const [driverPhone, setDriverPhone] = useState('+91 98451 22910');

  const filteredTransfers = transfers.filter((t) => {
    if (statusFilter === 'all') return true;
    return t.status === statusFilter;
  });

  const handleCreateTransfer = (e: React.FormEvent) => {
    e.preventDefault();

    const src = LUXURY_BRANCHES.find((b) => b.id === sourceBranch)?.name || 'Indiranagar Flagship';
    const dest = LUXURY_BRANCHES.find((b) => b.id === destBranch)?.name || 'Lavelle Road Sanctuary';

    const newTrf: InterBranchStockTransfer = {
      id: `trf-${Date.now()}`,
      transferNumber: `TRF-2026-BLR-${Math.floor(100 + Math.random() * 900)}`,
      sourceBranchId: sourceBranch,
      sourceBranchName: src,
      destinationBranchId: destBranch,
      destinationBranchName: dest,
      requestedByStaffName: 'Salon Inventory Storekeeper',
      authorizedByManagerName: 'Rajesh Kumar (Operations Manager)',
      dispatchDate: new Date().toISOString().split('T')[0],
      expectedArrivalDate: new Date().toISOString().split('T')[0],
      transitVehicleNumber: transitVehicle,
      driverName,
      driverPhone,
      gatePassNumber: `GP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      items: [
        {
          sku: 'SKU-KER-MASQ-500',
          itemName: 'Kérastase Chronologiste Masque 500ml',
          category: 'hair_spa',
          batchNumber: 'LOT-KCH-8814',
          quantityRequested: 2,
          quantityDispatched: 2,
          unit: 'jars',
          unitCostINR: 6200,
          totalCostINR: 12400,
        },
        {
          sku: 'SKU-OLA-BOND-525',
          itemName: 'Olaplex No. 1 Bond Multiplier 525ml',
          category: 'hair_colouring',
          batchNumber: 'LOT-OLP-9912',
          quantityRequested: 1,
          quantityDispatched: 1,
          unit: 'bottles',
          unitCostINR: 9800,
          totalCostINR: 9800,
        },
      ],
      totalUnitsDispatched: 3,
      totalTransferValueINR: 22200,
      status: 'in_transit',
      transitTrackingNotes: 'Dispatched with authorized security gate pass.',
    };

    setTransfers([newTrf, ...transfers]);
    setIsCreateModalOpen(false);
  };

  const handleVerifyDelivery = (id: string) => {
    setTransfers(
      transfers.map((t) =>
        t.id === id
          ? {
              ...t,
              status: 'fully_verified_and_stocked',
              actualReceivedDate: new Date().toISOString().split('T')[0],
              transitTrackingNotes: 'Delivery verified and batch lots integrated into local branch inventory.',
            }
          : t
      )
    );
    if (selectedTransfer?.id === id) {
      setSelectedTransfer(null);
    }
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#8C2D4A]" />
              Inter-Branch Logistics & Stock Transfer Hub
            </h3>
            <Badge variant="gold" size="xs">
              5 Sanctuaries
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Dispatch, track, and reconcile chemical backbar and retail inventory transfers between Bengaluru branches.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="gold"
            size="sm"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setIsCreateModalOpen(true)}
          >
            Dispatch Stock Transfer
          </Button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'all', label: 'All Transfers' },
          { id: 'in_transit', label: 'In Transit' },
          { id: 'fully_verified_and_stocked', label: 'Fully Stocked & Verified' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setStatusFilter(tab.id)}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              statusFilter === tab.id
                ? 'bg-[#8C2D4A] text-white shadow-2xs'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Transfers Roster Table */}
      <div className="overflow-x-auto rounded-xl border border-[#E8DFC8]">
        <table className="w-full text-left">
          <thead className="bg-[#FAF7F2] text-stone-700 font-serif border-b border-[#E8DFC8]">
            <tr>
              <th className="p-3">Transfer No. & Gate Pass</th>
              <th className="p-3">Source & Destination</th>
              <th className="p-3">Dispatched Goods</th>
              <th className="p-3">Transit Courier</th>
              <th className="p-3 text-right">Transfer Valuation</th>
              <th className="p-3 text-center">Status</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EDE2]">
            {filteredTransfers.map((trf) => (
              <tr key={trf.id} className="hover:bg-stone-50/50">
                <td className="p-3">
                  <span className="font-mono font-bold text-[#8C2D4A] block">
                    {trf.transferNumber}
                  </span>
                  <span className="text-[10px] text-stone-400 block font-mono">
                    {trf.gatePassNumber} • {trf.dispatchDate}
                  </span>
                </td>

                <td className="p-3">
                  <div className="flex items-center gap-1 text-stone-800 font-medium">
                    <span className="truncate max-w-[130px]">{trf.sourceBranchName.split(' ')[0]}</span>
                    <ArrowRight className="w-3 h-3 text-[#D4AF37] shrink-0" />
                    <span className="truncate max-w-[130px] text-[#8C2D4A] font-bold">
                      {trf.destinationBranchName.split(' ')[0]}
                    </span>
                  </div>
                </td>

                <td className="p-3">
                  <span className="font-bold text-stone-800 block">
                    {trf.totalUnitsDispatched} Units Dispatched
                  </span>
                  <span className="text-[10px] text-stone-500 block truncate max-w-[200px]">
                    {trf.items.map((i) => `${i.quantityDispatched}x ${i.itemName.split(' ')[0]}`).join(', ')}
                  </span>
                </td>

                <td className="p-3 text-stone-600 text-[11px]">
                  <span className="block font-medium">{trf.driverName}</span>
                  <span className="text-[10px] text-stone-400 font-mono block">
                    {trf.transitVehicleNumber.split(' ')[0]}
                  </span>
                </td>

                <td className="p-3 text-right font-mono font-bold text-stone-900">
                  {formatINR(trf.totalTransferValueINR)}
                </td>

                <td className="p-3 text-center">
                  <Badge
                    variant={trf.status === 'fully_verified_and_stocked' ? 'success' : 'warning'}
                    size="xs"
                    withDot
                  >
                    {trf.status === 'fully_verified_and_stocked' ? 'Received & Stocked' : 'In Transit'}
                  </Badge>
                </td>

                <td className="p-3 text-center">
                  <Button
                    variant="outline"
                    size="xs"
                    leftIcon={<Eye className="w-3.5 h-3.5" />}
                    onClick={() => setSelectedTransfer(trf)}
                  >
                    Inspect Manifest
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Transfer Manifest Inspector Modal */}
      {selectedTransfer && (
        <Modal
          isOpen={!!selectedTransfer}
          onClose={() => setSelectedTransfer(null)}
          size="lg"
          title={`Inter-Branch Transfer Manifest • ${selectedTransfer.transferNumber}`}
          subtitle={`Gate Pass ${selectedTransfer.gatePassNumber} • ${selectedTransfer.sourceBranchName} to ${selectedTransfer.destinationBranchName}`}
        >
          <div className="space-y-4 text-xs">
            {/* Courier Banner */}
            <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-between">
              <div>
                <strong className="text-stone-900 block">
                  Courier: {selectedTransfer.driverName} ({selectedTransfer.driverPhone})
                </strong>
                <span className="text-[11px] text-stone-500 font-mono">
                  Vehicle: {selectedTransfer.transitVehicleNumber}
                </span>
              </div>
              <Badge
                variant={selectedTransfer.status === 'fully_verified_and_stocked' ? 'success' : 'warning'}
                size="xs"
              >
                {selectedTransfer.status.toUpperCase()}
              </Badge>
            </div>

            {/* Items Dispatched Table */}
            <div className="space-y-2">
              <h5 className="font-bold text-stone-900">Consolidated SKU Inventory Manifest</h5>
              <div className="rounded-xl border border-[#E8DFC8] overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-stone-50 text-stone-700 font-serif border-b border-[#E8DFC8]">
                    <tr>
                      <th className="p-2.5">SKU & Item Name</th>
                      <th className="p-2.5">Batch / Lot</th>
                      <th className="p-2.5 text-center">Dispatched</th>
                      <th className="p-2.5 text-right">Value (INR)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3EDE2]">
                    {selectedTransfer.items.map((item, idx) => (
                      <tr key={idx} className="hover:bg-stone-50/50">
                        <td className="p-2.5">
                          <strong className="text-stone-900 block">{item.itemName}</strong>
                          <span className="text-[10px] text-stone-400 font-mono">{item.sku}</span>
                        </td>
                        <td className="p-2.5 font-mono text-stone-600">{item.batchNumber}</td>
                        <td className="p-2.5 text-center font-bold">
                          {item.quantityDispatched} {item.unit}
                        </td>
                        <td className="p-2.5 text-right font-mono font-bold">
                          {formatINR(item.totalCostINR)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-stone-200">
              <div className="font-mono text-sm font-bold text-[#8C2D4A]">
                Total Manifest Value: {formatINR(selectedTransfer.totalTransferValueINR)}
              </div>

              <div className="flex items-center gap-2">
                {selectedTransfer.status === 'in_transit' && (
                  <Button
                    variant="primary"
                    size="sm"
                    leftIcon={<CheckCircle2 className="w-4 h-4" />}
                    onClick={() => handleVerifyDelivery(selectedTransfer.id)}
                  >
                    Confirm Delivery & Integrate Stock
                  </Button>
                )}
                <Button variant="outline" size="sm" onClick={() => setSelectedTransfer(null)}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Dispatch New Transfer Modal */}
      {isCreateModalOpen && (
        <Modal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          size="md"
          title="Dispatch Inter-Branch Stock Transfer"
          subtitle="Generate security gate pass and issue inventory from central store"
        >
          <form onSubmit={handleCreateTransfer} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">
                  Source Warehouse / Hub *
                </label>
                <select
                  value={sourceBranch}
                  onChange={(e) => setSourceBranch(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-stone-800 text-xs"
                >
                  {LUXURY_BRANCHES.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">
                  Destination Sanctuary *
                </label>
                <select
                  value={destBranch}
                  onChange={(e) => setDestBranch(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-stone-800 text-xs"
                >
                  {LUXURY_BRANCHES.filter((b) => b.id !== sourceBranch).map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Logistics Courier Van Registration *
              </label>
              <input
                type="text"
                required
                value={transitVehicle}
                onChange={(e) => setTransitVehicle(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-stone-800 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">
                  Assigned Driver Name *
                </label>
                <input
                  type="text"
                  required
                  value={driverName}
                  onChange={(e) => setDriverName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-stone-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">
                  Driver Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={driverPhone}
                  onChange={(e) => setDriverPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-stone-800 text-xs"
                />
              </div>
            </div>

            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-[11px]">
              <strong>Security Protocol:</strong> An authorized gate pass will be generated automatically upon dispatch. Destination store manager must visually inspect security tamper-evident seals before acceptance.
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-stone-200">
              <Button variant="outline" size="sm" type="button" onClick={() => setIsCreateModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" type="submit">
                Authorize & Dispatch Transfer
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
