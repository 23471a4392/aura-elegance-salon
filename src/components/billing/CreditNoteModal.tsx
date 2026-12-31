import React, { useState } from 'react';
import { DetailedPOSInvoice, CreditNoteRecord } from '../../types/billing';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import { FileText, AlertTriangle } from 'lucide-react';

export interface CreditNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoice: DetailedPOSInvoice | null;
  onIssueCreditNote: (creditNote: CreditNoteRecord) => void;
  authorizedManagerName?: string;
}

export const CreditNoteModal: React.FC<CreditNoteModalProps> = ({
  isOpen,
  onClose,
  invoice,
  onIssueCreditNote,
  authorizedManagerName = 'Rajesh Kumar (Salon Manager)',
}) => {
  if (!isOpen || !invoice) return null;

  const [refundAmount, setRefundAmount] = useState<number>(invoice.grandTotalINR);
  const [reason, setReason] = useState<string>('Service Adjustment / Client Satisfaction Policy');
  const [managerName, setManagerName] = useState<string>(authorizedManagerName);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newCreditNote: CreditNoteRecord = {
      id: `cn-${Date.now()}`,
      creditNoteNumber: `CN-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      originalInvoiceNumber: invoice.invoiceNumber,
      customerId: invoice.customerId,
      customerName: invoice.customerName,
      issueDate: new Date().toISOString().split('T')[0],
      refundAmountINR: Number(refundAmount),
      reason,
      authorizedByManagerName: managerName,
    };

    onIssueCreditNote(newCreditNote);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Issue Official GST Credit Note"
      subtitle={`Original Invoice: ${invoice.invoiceNumber} • Billed: ${invoice.customerName}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-amber-900 space-y-1">
          <div className="flex items-center gap-1.5 font-bold">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
            <span>Credit Note Issuance Advisory</span>
          </div>
          <p className="text-[11px] leading-relaxed">
            This action generates an official GST credit note reducing taxable supply value for Invoice #{invoice.invoiceNumber}.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Refund / Credit Amount (₹)"
            type="number"
            max={invoice.grandTotalINR}
            value={refundAmount}
            onChange={(e) => setRefundAmount(Number(e.target.value))}
            isRequired
          />
          <Input
            label="Authorized Manager"
            value={managerName}
            onChange={(e) => setManagerName(e.target.value)}
            isRequired
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
            Official Reason for Credit Adjustment
          </label>
          <textarea
            rows={2}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl p-2.5 outline-none"
            required
          />
        </div>

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="danger" size="sm">
            Issue Credit Note ({formatINR(refundAmount)})
          </Button>
        </div>
      </form>
    </Modal>
  );
};
