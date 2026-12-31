import React from 'react';
import { RetailProductDetailed } from '../../data/productsData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import { Star, ShoppingBag, Sparkles, CheckCircle2, ShieldCheck, Check } from 'lucide-react';

export interface ProductDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: RetailProductDetailed | null;
  onAddToCart: (product: RetailProductDetailed) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  isOpen,
  onClose,
  product,
  onAddToCart,
}) => {
  if (!isOpen || !product) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      footer={
        <div className="flex items-center justify-between w-full">
          <div>
            <div className="flex items-baseline gap-2">
              <strong className="font-serif text-2xl font-bold text-stone-900">
                {formatINR(product.price)}
              </strong>
              {product.originalPrice && (
                <span className="text-xs text-stone-400 line-through font-mono">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-stone-400">
              Inclusive of 18% GST (HSN: {product.hsnCode})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<ShoppingBag className="w-4 h-4" />}
              disabled={product.stock === 0}
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
            >
              Add to Boutique Bag
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-6 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Photo */}
          <div className="h-64 rounded-2xl overflow-hidden bg-stone-100 border border-[#E8DFC8]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Core Info */}
          <div className="space-y-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="stone" size="xs">{product.brand}</Badge>
                {product.stock > 0 ? (
                  <Badge variant="success" size="xs" withDot>{product.stock} Units In Stock</Badge>
                ) : (
                  <Badge variant="danger" size="xs">Out of Stock</Badge>
                )}
              </div>
              <h3 className="font-serif font-bold text-lg text-stone-900 leading-snug">
                {product.name}
              </h3>
              <div className="flex items-center gap-2 pt-0.5">
                <div className="flex items-center gap-1 text-amber-500 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{product.rating}</span>
                </div>
                <span className="text-stone-400">({product.reviewCount} verified client reviews)</span>
              </div>
            </div>

            <p className="text-stone-600 leading-relaxed text-xs">
              {product.longDescription}
            </p>

            <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-1 text-[11px]">
              <span className="font-bold text-stone-900 block">Recommended Hair & Skin Suitability:</span>
              <p className="text-stone-600">{product.skinOrHairType}</p>
            </div>
          </div>
        </div>

        {/* Ingredients & Usage */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#F3EDE2]">
          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
            <h4 className="font-serif font-bold text-xs text-stone-900 uppercase tracking-wider">
              Key Active Ingredients
            </h4>
            <div className="space-y-1.5">
              {product.keyIngredients.map((ing, i) => (
                <div key={i} className="flex items-start gap-2 text-stone-700">
                  <Check className="w-3.5 h-3.5 text-[#8C2D4A] shrink-0 mt-0.5" />
                  <span>{ing}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
            <h4 className="font-serif font-bold text-xs text-stone-900 uppercase tracking-wider">
              Professional Application Ritual
            </h4>
            <p className="text-stone-600 leading-relaxed text-xs">
              {product.usageDirections}
            </p>
          </div>
        </div>
      </div>
    </Modal>
  );
};
