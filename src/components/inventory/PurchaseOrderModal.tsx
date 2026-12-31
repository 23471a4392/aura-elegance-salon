import React, { useState } from 'react';
import { PurchaseOrderDetailed, PurchaseOrderItem } from '../../types/inventory';
import { SALON_SUPPLIERS_DATA } from '../../data/suppliersData';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import { Plus, Trash2, Send } from 'lucide-react';

export interface PurchaseOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  branchName?: string;
  onPlaceOrder: (po: PurchaseOrderDetailed) => void;
}

export const PurchaseOrderModal: React.FC<PurchaseOrderModalProps> = ({
  isOpen,
  onClose,
  branchName = 'Indiranagar 100ft Flagship',
  onPlaceOrder,
}) => {
  if (!isOpen) return null;

  const [selectedVendorId, setSelectedVendorId] = useState(SALON_SUPPLIERS_DATA[0]?.id || '');
  const [expectedDate, setExpectedDate] = useState('2026-09-15');

  // Items
  const [items, setItems] = useState<PurchaseOrderItem[]>([
    {
      itemId: 'inv-col-inoa-tube',
      itemName: "L'Oréal INOA Ammonia-Free 60ml Tubes",
      category: 'Colorants',
      orderedQuantity: 30,
      receivedQuantity: 0,
      unitCostPriceINR: 390,
      totalCostINR: 11700,
      hsnCode: '3305',
    },
  ]);

  const [newItemName, setNewItemName] = useState('');
  const [newQty, setNewQty] = useState<number>(10);
  const [newPrice, setNewPrice] = useState<number>(500);

  const selectedVendor = SALON_SUPPLIERS_DATA.find((v) => v.id === selectedVendorId);

  const handleAddItem = () => {
    if (!newItemName) return;
    const item: PurchaseOrderItem = {
      itemId: `item-${Date.now()}`,
      itemName: newItemName,
      category: 'Consumables',
      orderedQuantity: Number(newQty),
      receivedQuantity: 0,
      unitCostPriceINR: Number(newPrice),
      totalCostINR: Number(newQty) * Number(newPrice),
      hsnCode: '3304',
    };
    setItems([...items, item]);
    setNewItemName('');
  };

  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const subtotalCostINR = items.reduce((sum, it) => sum + it.totalCostINR, 0);
  const gstAmountINR = Math.round((subtotalCostINR * 18) / 100);
  const grandTotalCostINR = subtotalCostINR + gstAmountINR;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const po: PurchaseOrderDetailed = {
      id: `po-${Date.now()}`,
      poNumber: `PO-2026-BLR-${Math.floor(100 + Math.random() * 900)}`,
      branchId: 'branch-blr-indiranagar',
      branchName,
      vendorId: selectedVendorId,
      vendorName: selectedVendor ? selectedVendor.companyName : "L'Oréal India",
      orderDate: new Date().toISOString().split('T')[0],
      expectedDeliveryDate: expectedDate,
      status: 'submitted_to_vendor',
      items,
      subtotalCostINR,
      gstAmountINR,
      grandTotalCostINR,
      placedByManagerName: 'Rajesh Kumar',
    };

    onPlaceOrder(po);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title="Create Supplier Purchase Order (PO)"
      subtitle={`Distributor procurement replenishment for ${branchName}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Procurement Distributor"
            value={selectedVendorId}
            onChange={(e) => setSelectedVendorId(e.target.value)}
            options={SALON_SUPPLIERS_DATA.map((v) => ({
              value: v.id,
              label: v.companyName,
            }))}
            isRequired
          />

          <Input
            label="Expected Delivery Date"
            type="date"
            value={expectedDate}
            onChange={(e) => setExpectedDate(e.target.value)}
            isRequired
          />
        </div>

        {/* Add Items Row */}
        <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
          <span className="text-[10px] uppercase font-bold text-stone-400 block">
            Add Consumable / Retail Item
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <div className="sm:col-span-6">
              <input
                type="text"
                placeholder="Product description (e.g. Caviar Ritual Jars)"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                className="w-full bg-white border border-[#E8DFC8] rounded-xl px-3 py-1.5 text-xs outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <input
                type="number"
                placeholder="Qty"
                value={newQty}
                onChange={(e) => setNewQty(Number(e.target.value))}
                className="w-full bg-white border border-[#E8DFC8] rounded-xl px-2 py-1.5 text-xs outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <input
                type="number"
                placeholder="Cost (₹)"
                value={newPrice}
                onChange={(e) => setNewPrice(Number(e.target.value))}
                className="w-full bg-white border border-[#E8DFC8] rounded-xl px-2 py-1.5 text-xs outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <Button type="button" variant="primary" size="xs" fullWidth onClick={handleAddItem}>
                Add
              </Button>
            </div>
          </div>
        </div>

        {/* Items List */}
        <div className="space-y-1.5 max-h-48 overflow-y-auto">
          {items.map((it, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-white border border-[#E8DFC8] flex items-center justify-between"
            >
              <div className="min-w-0 flex-1">
                <strong className="text-stone-900 block truncate">{it.itemName}</strong>
                <span className="text-[10px] text-stone-400">
                  Qty: {it.orderedQuantity} @ {formatINR(it.unitCostPriceINR)} each
                </span>
              </div>
              <div className="flex items-center gap-3">
                <strong className="text-stone-900 font-mono">{formatINR(it.totalCostINR)}</strong>
                <button
                  type="button"
                  onClick={() => handleRemoveItem(idx)}
                  className="text-stone-400 hover:text-rose-600 p-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* PO Cost Totals */}
        <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-xs space-y-1">
          <div className="flex justify-between text-stone-600">
            <span>PO Subtotal:</span>
            <span>{formatINR(subtotalCostINR)}</span>
          </div>
          <div className="flex justify-between text-stone-600">
            <span>Integrated GST (IGST 18%):</span>
            <span>{formatINR(gstAmountINR)}</span>
          </div>
          <div className="flex justify-between text-stone-900 font-bold pt-1 border-t border-stone-200">
            <span>Total Purchase Order Value:</span>
            <span className="font-serif text-sm text-[#8C2D4A]">{formatINR(grandTotalCostINR)}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" leftIcon={<Send className="w-3.5 h-3.5" />}>
            Transmit Purchase Order ({formatINR(grandTotalCostINR)})
          </Button>
        </div>
      </form>
    </Modal>
  );
};
