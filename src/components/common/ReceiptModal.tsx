import React from 'react';
import { Bill } from '../../types';
import { X, Printer, CheckCircle, Sparkles, ShieldCheck } from 'lucide-react';

interface ReceiptModalProps {
  bill: Bill | null;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ bill, onClose }) => {
  if (!bill) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#E8DFC8]">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#2D2422] text-[#F3EDE2] no-print">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            <span className="font-serif tracking-wider uppercase text-sm font-semibold">
              Official Tax Invoice & Receipt
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-medium rounded-lg transition-colors shadow-sm"
            >
              <Printer className="w-4 h-4" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Body */}
        <div id="printable-receipt" className="p-8 bg-[#FAF7F2] text-[#1E1917] max-h-[80vh] overflow-y-auto">
          {/* Salon Brand Header */}
          <div className="text-center border-b border-[#E8DFC8] pb-6 mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#8C2D4A] text-[#D4AF37] mb-2 shadow-md">
              <Sparkles className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-[#1E1917]">
              AURA ELEGANCE
            </h2>
            <p className="text-xs uppercase tracking-widest text-[#8C2D4A] font-medium mt-0.5">
              Luxury Beauty Parlour, Spa & Wellness Studio
            </p>
            <p className="text-xs text-stone-500 mt-1">
              42, Lavelle Road, Shanthala Nagar, Bengaluru, Karnataka 560001
            </p>
            <p className="text-xs text-stone-500">
              Phone: +91 98765 43210 | GSTIN: 29AABCA9812C1Z4
            </p>
          </div>

          {/* Invoice Meta Grid */}
          <div className="grid grid-cols-2 gap-4 text-xs bg-white p-4 rounded-xl border border-[#E8DFC8] mb-6">
            <div>
              <p className="text-stone-400 uppercase font-medium">Billed To:</p>
              <p className="font-semibold text-sm text-[#1E1917]">{bill.customerName}</p>
              <p className="text-stone-600">{bill.customerPhone}</p>
              <p className="text-stone-500">Customer ID: {bill.customerId}</p>
            </div>
            <div className="text-right">
              <p className="text-stone-400 uppercase font-medium">Invoice Details:</p>
              <p className="font-semibold text-sm text-[#8C2D4A]">{bill.invoiceNumber}</p>
              <p className="text-stone-600">
                Date: {new Date(bill.createdAt).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </p>
              <p className="text-stone-600">
                Time: {new Date(bill.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>

          {/* Items Table */}
          <table className="w-full text-left text-xs mb-6">
            <thead>
              <tr className="border-b-2 border-[#8C2D4A] text-[#8C2D4A] font-semibold uppercase tracking-wider">
                <th className="py-2.5">Item / Service Description</th>
                <th className="py-2.5 text-center">Qty</th>
                <th className="py-2.5 text-right">Price</th>
                <th className="py-2.5 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8DFC8]">
              {bill.items.map((item, idx) => (
                <tr key={idx} className="hover:bg-white/60">
                  <td className="py-3">
                    <p className="font-semibold text-stone-900">{item.name}</p>
                    {item.beauticianName && (
                      <p className="text-[11px] text-stone-500">Specialist: {item.beauticianName}</p>
                    )}
                    <span className="inline-block text-[10px] px-2 py-0.5 mt-0.5 rounded bg-[#F3EDE2] text-[#8C2D4A] font-medium">
                      {item.type === 'service' ? 'Salon Service' : 'Retail Product'}
                    </span>
                  </td>
                  <td className="py-3 text-center text-stone-700">{item.quantity}</td>
                  <td className="py-3 text-right text-stone-700">₹{item.price.toLocaleString('en-IN')}</td>
                  <td className="py-3 text-right font-semibold text-stone-900">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Calculations Summary */}
          <div className="border-t border-[#E8DFC8] pt-4 space-y-2 text-xs">
            <div className="flex justify-between text-stone-600">
              <span>Subtotal:</span>
              <span>₹{bill.subtotal.toLocaleString('en-IN')}</span>
            </div>
            {bill.discountAmount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Special Privilege Discount:</span>
                <span>- ₹{bill.discountAmount.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between text-stone-600">
              <span>GST (Goods & Services Tax 18%):</span>
              <span>₹{bill.taxAmount.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-[#1E1917] border-t-2 border-[#8C2D4A] pt-2 mt-2">
              <span>Grand Total:</span>
              <span className="text-[#8C2D4A]">₹{bill.grandTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Payment Status Stamp */}
          <div className="mt-6 p-4 rounded-xl bg-white border border-[#E8DFC8] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  bill.status === 'paid'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                {bill.status === 'paid' ? (
                  <CheckCircle className="w-6 h-6" />
                ) : (
                  <ShieldCheck className="w-6 h-6" />
                )}
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                  Payment Status
                </p>
                <p className="text-sm font-bold text-stone-900 uppercase">
                  {bill.status === 'paid' ? 'Paid & Verified' : bill.status.replace('_', ' ')}
                </p>
                {bill.paymentMethod && (
                  <p className="text-xs text-stone-500">
                    Mode: {bill.paymentMethod.toUpperCase()} | Paid at:{' '}
                    {bill.paidAt ? new Date(bill.paidAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'}
                  </p>
                )}
              </div>
            </div>

            {/* QR Mock */}
            <div className="text-center">
              <div className="w-16 h-16 border-2 border-stone-800 p-1 bg-white rounded-lg inline-flex items-center justify-center shadow-inner">
                <div className="w-full h-full bg-stone-900 flex items-center justify-center text-[8px] text-white font-mono text-center leading-none p-1">
                  AURA-QR VERIFIED
                </div>
              </div>
              <p className="text-[9px] text-stone-400 mt-1">Scan to Verify</p>
            </div>
          </div>

          {/* Footer note */}
          <div className="text-center text-[11px] text-stone-400 mt-6 pt-4 border-t border-dashed border-[#E8DFC8]">
            <p className="font-serif italic text-stone-600">
              Thank you for trusting Aura Elegance Salon & Spa.
            </p>
            <p>Appointments can be rescheduled up to 4 hours in advance. Taxes as applicable.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
