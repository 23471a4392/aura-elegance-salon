import React, { useState } from 'react';
import { LinenCategoryInventory, MASTER_LINEN_INVENTORY } from '../../data/linenLaundryData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Layers,
  Sparkles,
  Shirt,
  Flame,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Truck,
  Plus
} from 'lucide-react';

export const LinenInventoryTracker: React.FC = () => {
  const [linenList, setLinenList] = useState<LinenCategoryInventory[]>(MASTER_LINEN_INVENTORY);
  const [selectedLinen, setSelectedLinen] = useState<LinenCategoryInventory | null>(null);
  const [washBatchQty, setWashBatchQty] = useState<number>(20);

  const totalCirculation = linenList.reduce((sum, item) => sum + item.cleanInCirculation, 0);
  const totalInWash = linenList.reduce((sum, item) => sum + item.currentlyInWash, 0);
  const totalFolded = linenList.reduce((sum, item) => sum + item.steamIroningFolded, 0);

  const handleSendToWash = (id: string) => {
    setLinenList(
      linenList.map((item) => {
        if (item.id === id) {
          const qty = Math.min(item.cleanInCirculation, washBatchQty);
          return {
            ...item,
            cleanInCirculation: item.cleanInCirculation - qty,
            currentlyInWash: item.currentlyInWash + qty,
          };
        }
        return item;
      })
    );
    alert(`Dispatched ${washBatchQty} units to 90°C ozone thermal wash cycle!`);
  };

  const handleCheckInClean = (id: string) => {
    setLinenList(
      linenList.map((item) => {
        if (item.id === id && item.currentlyInWash > 0) {
          const qty = Math.min(item.currentlyInWash, washBatchQty);
          return {
            ...item,
            currentlyInWash: item.currentlyInWash - qty,
            steamIroningFolded: item.steamIroningFolded + qty,
            cleanInCirculation: item.cleanInCirculation + qty,
          };
        }
        return item;
      })
    );
    alert(`Restocked ${washBatchQty} units of sanitized, steam-ironed linen into circulation!`);
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Shirt className="w-5 h-5 text-[#8C2D4A]" />
              Luxury Linen & Egyptian Cotton Laundry Hub
            </h3>
            <Badge variant="gold" size="xs">
              90°C Thermal Disinfection
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            RFID-tracked linen management for salon bath sheets, bridal silk kimonos, and bamboo facial bed covers.
          </p>
        </div>

        {/* Aggregate Tiles */}
        <div className="flex items-center gap-3 text-center">
          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-0.5">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">Clean On Floor</span>
            <strong className="font-mono text-base font-bold text-emerald-700">{totalCirculation}</strong>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-0.5">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">In Laundry</span>
            <strong className="font-mono text-base font-bold text-amber-700">{totalInWash}</strong>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-0.5">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">Fresh Folded</span>
            <strong className="font-mono text-base font-bold text-[#8C2D4A]">{totalFolded}</strong>
          </div>
        </div>
      </div>

      {/* Linen Inventory Table */}
      <div className="overflow-x-auto rounded-xl border border-[#E8DFC8]">
        <table className="w-full text-left">
          <thead className="bg-[#FAF7F2] text-stone-700 font-serif border-b border-[#E8DFC8]">
            <tr>
              <th className="p-3">Linen Classification</th>
              <th className="p-3 text-center">Clean in Use</th>
              <th className="p-3 text-center">In Laundry (90°C)</th>
              <th className="p-3 text-center">Folded & Ironed</th>
              <th className="p-3 text-center">Par Stock Status</th>
              <th className="p-3 text-right">Unit Value</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EDE2]">
            {linenList.map((item) => {
              const isLow = item.cleanInCirculation <= item.reorderTriggerThreshold;

              return (
                <tr key={item.id} className="hover:bg-stone-50/50">
                  <td className="p-3">
                    <strong className="text-stone-900 block text-xs">{item.itemDescription}</strong>
                    <span className="text-[10px] text-stone-400 block font-sans">
                      {item.materialSpecification}
                    </span>
                  </td>

                  <td className="p-3 text-center font-mono font-bold text-emerald-700 text-sm">
                    {item.cleanInCirculation}
                  </td>

                  <td className="p-3 text-center font-mono font-bold text-amber-700 text-sm">
                    {item.currentlyInWash}
                  </td>

                  <td className="p-3 text-center font-mono text-stone-800 text-sm">
                    {item.steamIroningFolded}
                  </td>

                  <td className="p-3 text-center">
                    <Badge variant={isLow ? 'danger' : 'success'} size="xs" withDot>
                      {isLow ? 'Low Par Warning' : 'Adequate Par'}
                    </Badge>
                  </td>

                  <td className="p-3 text-right font-mono font-bold text-stone-900">
                    {formatINR(item.unitReplacementCostINR)}
                  </td>

                  <td className="p-3 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <Button
                        variant="outline"
                        size="xs"
                        leftIcon={<Flame className="w-3 h-3 text-amber-600" />}
                        onClick={() => handleSendToWash(item.id)}
                      >
                        Send to Wash
                      </Button>

                      <Button
                        variant="primary"
                        size="xs"
                        leftIcon={<CheckCircle2 className="w-3 h-3" />}
                        onClick={() => handleCheckInClean(item.id)}
                      >
                        Check-In Clean
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
