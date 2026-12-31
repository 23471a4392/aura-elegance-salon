import React from 'react';
import { RetailProductDetailed } from '../../data/productsData';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, Gift, Sparkles } from 'lucide-react';

export interface CartItemDetailed {
  product: RetailProductDetailed;
  quantity: number;
}

export interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems?: CartItemDetailed[];
  onUpdateQuantity?: (productId: string, newQuantity: number) => void;
  onRemoveItem?: (productId: string) => void;
  onProceedToCheckout?: () => void;
  onRequireLogin?: (msg?: any) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onRequireLogin,
}) => {
  const {
    cart: appContextCart,
    updateCartQuantity: appUpdateQty,
    removeFromCart: appRemove,
    cartTotal: appTotal,
    isAuthenticated,
  } = useApp();

  if (!isOpen) return null;

  const effectiveCartItems: CartItemDetailed[] = cartItems || appContextCart.map((item) => ({
    product: item.product as any,
    quantity: item.quantity,
  }));

  const handleUpdateQty = (productId: string, qty: number) => {
    if (onUpdateQuantity) {
      onUpdateQuantity(productId, qty);
    } else {
      appUpdateQty(productId, qty);
    }
  };

  const handleRemove = (productId: string) => {
    if (onRemoveItem) {
      onRemoveItem(productId);
    } else {
      appRemove(productId);
    }
  };

  const handleCheckout = () => {
    if (!isAuthenticated && onRequireLogin) {
      onRequireLogin('Please sign in to complete your sanctuary boutique order.');
      return;
    }
    if (onProceedToCheckout) {
      onProceedToCheckout();
    }
  };

  const subtotal = cartItems
    ? cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    : appTotal;

  const freeGiftThreshold = 5000;
  const remainingForGift = Math.max(0, freeGiftThreshold - subtotal);
  const giftProgress = Math.min(100, Math.round((subtotal / freeGiftThreshold) * 100));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl flex flex-col z-10 border-l border-[#E8DFC8]">
        {/* Drawer Header */}
        <div className="p-5 bg-[#FAF7F2] border-b border-[#E8DFC8] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#8C2D4A]" />
            <h3 className="font-serif font-bold text-lg text-stone-900">
              Your Boutique Bag ({effectiveCartItems.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-200/50 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Sample Reward Progress Bar */}
        <div className="p-4 bg-amber-50/70 border-b border-amber-200/60 space-y-2 text-xs">
          <div className="flex items-center justify-between text-amber-900 font-semibold">
            <span className="flex items-center gap-1.5">
              <Gift className="w-4 h-4 text-[#8C2D4A]" />
              {remainingForGift > 0 ? (
                <span>Add {formatINR(remainingForGift)} more for Free Caviar Sample</span>
              ) : (
                <strong className="text-emerald-700">Unlocked: Free Kérastase Travel Elixir!</strong>
              )}
            </span>
            <span className="font-bold">{giftProgress}%</span>
          </div>
          <div className="w-full bg-amber-200/60 h-2 rounded-full overflow-hidden">
            <div
              className="bg-[#8C2D4A] h-full rounded-full transition-all duration-300"
              style={{ width: `${giftProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
          {effectiveCartItems.length === 0 ? (
            <div className="text-center py-16 space-y-3 text-stone-400">
              <ShoppingBag className="w-12 h-12 mx-auto stroke-1" />
              <p>Your boutique bag is currently empty.</p>
              <Button variant="outline" size="sm" onClick={onClose}>
                Browse Products
              </Button>
            </div>
          ) : (
            effectiveCartItems.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="p-3 rounded-2xl bg-white border border-[#E8DFC8] flex items-center justify-between gap-3 shadow-2xs"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-14 h-14 rounded-xl object-cover border border-[#E8DFC8] shrink-0"
                />

                <div className="min-w-0 flex-1 space-y-0.5">
                  <span className="text-[10px] text-stone-400 block truncate">
                    {product.brand}
                  </span>
                  <strong className="text-stone-900 block truncate text-xs">
                    {product.name}
                  </strong>
                  <strong className="text-[#8C2D4A] font-mono text-xs block">
                    {formatINR(product.price)}
                  </strong>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <button
                    onClick={() => handleRemove(product.id)}
                    className="text-stone-400 hover:text-rose-600 p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-1.5 bg-stone-100 p-0.5 rounded-lg">
                    <button
                      onClick={() => handleUpdateQty(product.id, quantity - 1)}
                      className="w-5 h-5 flex items-center justify-center hover:bg-white rounded text-stone-600 cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-mono font-bold text-xs px-1.5">{quantity}</span>
                    <button
                      onClick={() => handleUpdateQty(product.id, quantity + 1)}
                      className="w-5 h-5 flex items-center justify-center hover:bg-white rounded text-stone-600 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {effectiveCartItems.length > 0 && (
          <div className="p-5 bg-[#FAF7F2] border-t border-[#E8DFC8] space-y-3 shrink-0 text-xs">
            <div className="space-y-1.5">
              <div className="flex justify-between text-stone-600">
                <span>Boutique Subtotal:</span>
                <span className="font-mono">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-stone-500 text-[11px]">
                <span>Standard Delivery (Bengaluru):</span>
                <span className="text-emerald-700 font-bold uppercase">Free Sanctuary Delivery</span>
              </div>
              <div className="flex justify-between font-bold text-base text-stone-900 pt-2 border-t border-[#E8DFC8]">
                <span>Total Amount:</span>
                <span className="text-[#8C2D4A] font-serif text-lg">{formatINR(subtotal)}</span>
              </div>
            </div>

            <Button
              variant="gold"
              size="md"
              fullWidth
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={handleCheckout}
            >
              Checkout ({formatINR(subtotal)})
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
