import React, { useState, useMemo } from 'react';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Calculator,
  IndianRupee,
  CreditCard,
  QrCode,
  Sparkles,
  FileCheck,
  AlertTriangle,
  CheckCircle2,
  Printer,
  Coins
} from 'lucide-react';

export interface DayEndFloatClosingModalProps {
  isOpen: boolean;
  onClose: () => void;
  branchName?: string;
  cashierName?: string;
  systemCashSalesINR?: number;
  systemCardSalesINR?: number;
  systemUpiSalesINR?: number;
  onConfirmDayClose?: (closingReport: any) => void;
}

export const DayEndFloatClosingModal: React.FC<DayEndFloatClosingModalProps> = ({
  isOpen,
  onClose,
  branchName = 'Indiranagar 100ft Flagship',
  cashierName = 'Pooja Varma',
  systemCashSalesINR = 28450,
  systemCardSalesINR = 74600,
  systemUpiSalesINR = 58200,
  onConfirmDayClose,
}) => {
  const openingFloatINR = 5000;

  // Denominations count state
  const [c500, setC500] = useState<number>(56);
  const [c200, setC200] = useState<number>(24);
  const [c100, setC100] = useState<number>(10);
  const [c50, setC50] = useState<number>(8);
  const [cCoins, setCCoins] = useState<number>(250);

  // Card & UPI batch slip values
  const [settledCardEDCINR, setSettledCardEDCINR] = useState<number>(74600);
  const [settledUpiTerminalINR, setSettledUpiTerminalINR] = useState<number>(58200);

  // Petty cash disbursements
  const [pettyCashExpenses, setPettyCashExpenses] = useState<number>(1200);
  const [pettyCashNotes, setPettyCashNotes] = useState('Fresh Madurai Mogra Flowers for Bridal Suite & Organic Green Tea bags');

  const [managerSignature, setManagerSignature] = useState('Rajesh Kumar');
  const [isZReportPrinted, setIsZReportPrinted] = useState(false);

  if (!isOpen) return null;

  // Physical cash counted calculation
  const totalPhysicalCashCounted = useMemo(() => {
    return (
      c500 * 500 +
      c200 * 200 +
      c100 * 100 +
      c50 * 50 +
      cCoins
    );
  }, [c500, c200, c100, c50, cCoins]);

  // Expected cash in drawer = Opening Float + System Cash Sales - Petty Cash Expenses
  const expectedCashInDrawer = openingFloatINR + systemCashSalesINR - pettyCashExpenses;
  const cashVarianceINR = totalPhysicalCashCounted - expectedCashInDrawer;

  const cardVarianceINR = settledCardEDCINR - systemCardSalesINR;
  const upiVarianceINR = settledUpiTerminalINR - systemUpiSalesINR;

  const totalSalesReconciled = systemCashSalesINR + systemCardSalesINR + systemUpiSalesINR;

  const handleFinalize = () => {
    const report = {
      closedAt: new Date().toISOString(),
      branchName,
      cashierName,
      openingFloatINR,
      totalPhysicalCashCounted,
      expectedCashInDrawer,
      cashVarianceINR,
      settledCardEDCINR,
      cardVarianceINR,
      settledUpiTerminalINR,
      upiVarianceINR,
      totalSalesReconciled,
      pettyCashExpenses,
      pettyCashNotes,
      managerSignature,
    };
    onConfirmDayClose?.(report);
    setIsZReportPrinted(true);
    alert('Day-End Float Closure & Z-Report successfully archived into Master Financial Ledger!');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="2xl"
      title="Daily Register Reconciliation & Day-End Float Closure"
      subtitle={`Shift End Z-Report • ${branchName} • Cashier: ${cashierName}`}
    >
      <div className="space-y-6 text-xs text-stone-800">
        {/* Sales Overview Banner */}
        <div className="p-4 rounded-xl bg-stone-900 text-white grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <span className="text-stone-400 text-[10px] uppercase font-bold block">Opening Register Float</span>
            <strong className="font-mono text-base text-[#D4AF37]">{formatINR(openingFloatINR)}</strong>
          </div>

          <div>
            <span className="text-stone-400 text-[10px] uppercase font-bold block">System Gross Sales</span>
            <strong className="font-mono text-base text-emerald-400">{formatINR(totalSalesReconciled)}</strong>
          </div>

          <div>
            <span className="text-stone-400 text-[10px] uppercase font-bold block">Physical Cash Counted</span>
            <strong className="font-mono text-base text-white">{formatINR(totalPhysicalCashCounted)}</strong>
          </div>

          <div>
            <span className="text-stone-400 text-[10px] uppercase font-bold block">Cash Variance</span>
            <strong
              className={`font-mono text-base font-bold ${
                cashVarianceINR === 0
                  ? 'text-emerald-400'
                  : cashVarianceINR > 0
                  ? 'text-blue-400'
                  : 'text-rose-400'
              }`}
            >
              {cashVarianceINR >= 0 ? `+${formatINR(cashVarianceINR)}` : `-${formatINR(Math.abs(cashVarianceINR))}`}
            </strong>
          </div>
        </div>

        {/* Denomination-Wise Physical Cash Counter */}
        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-3">
          <div className="flex items-center justify-between border-b border-[#E8DFC8] pb-2">
            <h4 className="font-serif font-bold text-sm text-stone-900 flex items-center gap-1.5">
              <Coins className="w-4 h-4 text-[#8C2D4A]" />
              Physical Cash Denomination Breakdown
            </h4>
            <span className="text-[11px] font-mono text-stone-600 font-bold">
              Total Counted: {formatINR(totalPhysicalCashCounted)}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-stone-600 mb-1">
                ₹500 Notes (x {c500})
              </label>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  min="0"
                  value={c500}
                  onChange={(e) => setC500(Number(e.target.value) || 0)}
                  className="w-full px-2 py-1.5 rounded-lg border border-[#E8DFC8] bg-white font-mono text-xs font-bold"
                />
              </div>
              <span className="text-[10px] text-stone-400 font-mono mt-0.5 block">
                = {formatINR(c500 * 500)}
              </span>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-stone-600 mb-1">
                ₹200 Notes (x {c200})
              </label>
              <input
                type="number"
                min="0"
                value={c200}
                onChange={(e) => setC200(Number(e.target.value) || 0)}
                className="w-full px-2 py-1.5 rounded-lg border border-[#E8DFC8] bg-white font-mono text-xs font-bold"
              />
              <span className="text-[10px] text-stone-400 font-mono mt-0.5 block">
                = {formatINR(c200 * 200)}
              </span>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-stone-600 mb-1">
                ₹100 Notes (x {c100})
              </label>
              <input
                type="number"
                min="0"
                value={c100}
                onChange={(e) => setC100(Number(e.target.value) || 0)}
                className="w-full px-2 py-1.5 rounded-lg border border-[#E8DFC8] bg-white font-mono text-xs font-bold"
              />
              <span className="text-[10px] text-stone-400 font-mono mt-0.5 block">
                = {formatINR(c100 * 100)}
              </span>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-stone-600 mb-1">
                ₹50 Notes (x {c50})
              </label>
              <input
                type="number"
                min="0"
                value={c50}
                onChange={(e) => setC50(Number(e.target.value) || 0)}
                className="w-full px-2 py-1.5 rounded-lg border border-[#E8DFC8] bg-white font-mono text-xs font-bold"
              />
              <span className="text-[10px] text-stone-400 font-mono mt-0.5 block">
                = {formatINR(c50 * 50)}
              </span>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-stone-600 mb-1">
                ₹20 / ₹10 & Coins
              </label>
              <input
                type="number"
                min="0"
                value={cCoins}
                onChange={(e) => setCCoins(Number(e.target.value) || 0)}
                className="w-full px-2 py-1.5 rounded-lg border border-[#E8DFC8] bg-white font-mono text-xs font-bold"
              />
              <span className="text-[10px] text-stone-400 font-mono mt-0.5 block">
                = {formatINR(cCoins)}
              </span>
            </div>
          </div>
        </div>

        {/* Digital EDC & UPI Settlement */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-white border border-[#E8DFC8] space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-stone-900 flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#8C2D4A]" />
                Card EDC Terminal Batch Slip
              </span>
              <Badge variant={cardVarianceINR === 0 ? 'success' : 'danger'} size="xs">
                {cardVarianceINR === 0 ? 'Matched ✓' : 'Variance Detected'}
              </Badge>
            </div>

            <div className="flex items-center justify-between text-[11px] text-stone-600">
              <span>System Billed: <strong>{formatINR(systemCardSalesINR)}</strong></span>
              <span>Settled Batch Slip:</span>
            </div>

            <input
              type="number"
              value={settledCardEDCINR}
              onChange={(e) => setSettledCardEDCINR(Number(e.target.value) || 0)}
              className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] font-mono text-xs font-bold bg-[#FAF7F2]"
            />
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#E8DFC8] space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-stone-900 flex items-center gap-1.5">
                <QrCode className="w-4 h-4 text-[#8C2D4A]" />
                UPI Dynamic QR Terminal Settlement
              </span>
              <Badge variant={upiVarianceINR === 0 ? 'success' : 'danger'} size="xs">
                {upiVarianceINR === 0 ? 'Matched ✓' : 'Variance Detected'}
              </Badge>
            </div>

            <div className="flex items-center justify-between text-[11px] text-stone-600">
              <span>System Billed: <strong>{formatINR(systemUpiSalesINR)}</strong></span>
              <span>Settled QR Merchant:</span>
            </div>

            <input
              type="number"
              value={settledUpiTerminalINR}
              onChange={(e) => setSettledUpiTerminalINR(Number(e.target.value) || 0)}
              className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] font-mono text-xs font-bold bg-[#FAF7F2]"
            />
          </div>
        </div>

        {/* Petty Cash Disbursements */}
        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-bold text-stone-900">
              Petty Cash Daily Outflows & Operational Disbursements
            </span>
            <span className="font-mono font-bold text-rose-700">
              -{formatINR(pettyCashExpenses)}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-stone-600 mb-1">
                Disbursed Amount (INR)
              </label>
              <input
                type="number"
                value={pettyCashExpenses}
                onChange={(e) => setPettyCashExpenses(Number(e.target.value) || 0)}
                className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white font-mono text-xs font-bold"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[10px] font-bold text-stone-600 mb-1">
                Expense Purpose & Voucher Description
              </label>
              <input
                type="text"
                value={pettyCashNotes}
                onChange={(e) => setPettyCashNotes(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs"
              />
            </div>
          </div>
        </div>

        {/* Manager Sign-Off & Submission */}
        <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <strong className="text-stone-900 block">
              Shift Closure Authorization & Audit Sign-Off
            </strong>
            <p className="text-[11px] text-stone-500">
              Executing day-end lock locks all invoices from further edits and exports the GSTR-1 daily tally.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Printer className="w-4 h-4" />}
              onClick={() => window.print()}
            >
              Print Z-Report
            </Button>

            <Button
              variant="primary"
              size="sm"
              leftIcon={<FileCheck className="w-4 h-4" />}
              onClick={handleFinalize}
            >
              Execute Day-End Register Lock
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
