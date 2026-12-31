import React, { useState } from 'react';
import { CartItemDetailed } from './CartDrawer';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import { validateIndianMobile, validatePincode } from '../../utils/validation';
import { CheckCircle2, ShieldCheck, Truck, CreditCard, Banknote, QrCode } from 'lucide-react';

export interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItemDetailed[];
  onOrderCompleted: (orderId: string, grandTotal: number) => void;
  initialCustomerName?: string;
  initialCustomerPhone?: string;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onOrderCompleted,
  initialCustomerName = '',
  initialCustomerPhone = '',
}) => {
  if (!isOpen) return null;

  const [name, setName] = useState(initialCustomerName);
  const [phone, setPhone] = useState(initialCustomerPhone);
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('560038');
  const [city, setCity] = useState('Bengaluru');
  const [paymentMode, setPaymentMode] = useState<'upi' | 'card' | 'cod'>('upi');
  const [isOrdered, setIsOrdered] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');

  const [phoneError, setPhoneError] = useState('');
  const [pinError, setPinError] = useState('');

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const pVal = validateIndianMobile(phone);
    if (!pVal.isValid) {
      setPhoneError(pVal.errorMessage || '');
      return;
    }
    setPhoneError('');

    const pinVal = validatePincode(pincode);
    if (!pinVal.isValid) {
      setPinError(pinVal.errorMessage || '');
      return;
    }
    setPinError('');

    const newOrderId = `ORD-AE-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setPlacedOrderId(newOrderId);
    setIsOrdered(true);
    onOrderCompleted(newOrderId, subtotal);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title="Boutique Luxury Checkout"
      subtitle="Guaranteed authentic salon imports delivered to your residence"
    >
      {isOrdered ? (
        <div className="text-center py-8 space-y-4 animate-fadeIn text-xs">
          <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-300 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h3 className="font-serif font-bold text-2xl text-stone-900">
              Order Confirmed & Scheduled!
            </h3>
            <p className="text-xs text-stone-500 font-mono">
              Order Reference #{placedOrderId} • Amount: {formatINR(subtotal)}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] max-w-sm mx-auto text-left space-y-1.5">
            <div className="flex justify-between text-stone-600">
              <span>Recipient:</span>
              <strong className="text-stone-900">{name}</strong>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Delivery Address:</span>
              <span className="text-stone-900 truncate max-w-[180px]">{address}, {pincode}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Payment Mode:</span>
              <strong className="text-stone-900 uppercase">{paymentMode}</strong>
            </div>
          </div>

          <div className="pt-4">
            <Button variant="primary" size="md" onClick={onClose}>
              Continue Shopping
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Recipient Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              isRequired
              placeholder="e.g. Ananya Deshmukh"
            />

            <Input
              label="Contact Mobile Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              errorMessage={phoneError}
              isRequired
              placeholder="+91 98765 43210"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <Input
                label="Delivery Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                isRequired
                placeholder="Apartment, Street Name, Landmark"
              />
            </div>

            <Input
              label="PIN Code"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              errorMessage={pinError}
              isRequired
              placeholder="560038"
            />
          </div>

          {/* Payment Selection */}
          <div className="space-y-2 pt-2 border-t border-[#F3EDE2]">
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700">
              Select Payment Method
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'upi', label: 'UPI / QR', icon: <QrCode className="w-4 h-4" /> },
                { id: 'card', label: 'Card Payment', icon: <CreditCard className="w-4 h-4" /> },
                { id: 'cod', label: 'Cash on Delivery', icon: <Banknote className="w-4 h-4" /> },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPaymentMode(m.id as any)}
                  className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    paymentMode === m.id
                      ? 'bg-[#FAF7F2] border-[#8C2D4A] text-[#8C2D4A] font-bold shadow-xs'
                      : 'bg-white border-[#E8DFC8] text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  {m.icon}
                  <span className="text-[11px]">{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Order Total Review */}
          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-stone-400 block">
                Total Order Amount ({cartItems.length} items)
              </span>
              <strong className="font-serif text-xl font-bold text-stone-900">
                {formatINR(subtotal)}
              </strong>
            </div>

            <div className="text-right text-[11px] text-emerald-700 font-bold flex items-center gap-1">
              <Truck className="w-4 h-4" />
              <span>Complimentary Express Delivery</span>
            </div>
          </div>

          <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="gold" size="sm">
              Confirm Order & Pay {formatINR(subtotal)}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};
