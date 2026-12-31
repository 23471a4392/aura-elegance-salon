import React, { useState, useMemo } from 'react';
import { RetailProductDetailed } from '../../data/productsData';
import { SearchBar } from '../ui/SearchBar';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import { ShoppingBag, Star, Sparkles, Filter, Check, Eye } from 'lucide-react';

export interface ProductCatalogViewProps {
  products: RetailProductDetailed[];
  onSelectProduct: (product: RetailProductDetailed) => void;
  onAddToCart: (product: RetailProductDetailed) => void;
  cartItemCount?: number;
  onOpenCart?: () => void;
}

export const ProductCatalogView: React.FC<ProductCatalogViewProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  cartItemCount = 0,
  onOpenCart,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);

  const brands = useMemo(() => {
    const bSet = new Set<string>();
    products.forEach((p) => bSet.add(p.brand));
    return ['all', ...Array.from(bSet)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      const matchesCat = selectedCategory === 'all' || prod.category === selectedCategory;
      const matchesBrand = selectedBrand === 'all' || prod.brand === selectedBrand;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        prod.name.toLowerCase().includes(q) ||
        prod.brand.toLowerCase().includes(q) ||
        prod.shortDescription.toLowerCase().includes(q) ||
        prod.skinOrHairType.toLowerCase().includes(q);

      const matchesStock = !inStockOnly || prod.stock > 0;

      return matchesCat && matchesBrand && matchesSearch && matchesStock;
    });
  }, [products, selectedCategory, selectedBrand, searchQuery, inStockOnly]);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-[#FAF7F2] via-white to-amber-50 border border-[#E8DFC8] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#8C2D4A] px-3 py-1 rounded-full bg-[#8C2D4A]/10 border border-[#8C2D4A]/20">
            Aura Elegance Boutique
          </span>
          <h2 className="font-serif text-3xl font-bold text-stone-900">
            Prestige Haircare & Clinical Skincare
          </h2>
          <p className="text-xs text-stone-600 max-w-lg leading-relaxed">
            Salon-exclusive formulas prescribed by our master colourists and clinical aestheticians. 100% authentic import guarantees with same-day sanctuary delivery.
          </p>
        </div>

        {onOpenCart && (
          <Button
            variant="gold"
            size="md"
            leftIcon={<ShoppingBag className="w-4 h-4" />}
            onClick={onOpenCart}
          >
            Boutique Cart ({cartItemCount})
          </Button>
        )}
      </div>

      {/* Categories Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {[
          { id: 'all', label: 'All Boutique Items' },
          { id: 'haircare', label: 'Luxury Haircare & Oils' },
          { id: 'skincare', label: 'Clinical Skincare' },
          { id: 'styling_tools', label: 'Professional Styling Tools' },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wider transition-all shrink-0 cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-[#8C2D4A] text-white shadow-xs'
                : 'bg-white hover:bg-[#FAF7F2] text-stone-700 border border-[#E8DFC8]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-[#E8DFC8] shadow-xs">
        <div className="flex-1 max-w-md">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search shampoo, hair oil, Dyson, serum, Dermalogica..."
          />
        </div>

        <div className="flex items-center gap-3 flex-wrap text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-stone-500 font-semibold">Brand:</span>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="bg-white border border-[#E8DFC8] rounded-xl px-2.5 py-1.5 text-stone-800 outline-none cursor-pointer"
            >
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b === 'all' ? 'All Brands' : b}
                </option>
              ))}
            </select>
          </div>

          <label className="flex items-center gap-1.5 cursor-pointer text-stone-700 font-semibold">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="rounded border-stone-300 text-[#8C2D4A] focus:ring-[#8C2D4A]"
            />
            <span>In Stock Only</span>
          </label>
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filteredProducts.map((prod) => (
          <div
            key={prod.id}
            className="group bg-white rounded-3xl border border-[#E8DFC8] hover:border-[#8C2D4A]/50 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Product Photo */}
              <div className="relative h-52 overflow-hidden bg-stone-100">
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex gap-1">
                  <Badge variant="stone" size="xs">
                    {prod.brand}
                  </Badge>
                  {prod.isPopular && (
                    <Badge variant="gold" size="xs" withDot>
                      Best Seller
                    </Badge>
                  )}
                </div>

                {prod.stock === 0 && (
                  <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-2xs flex items-center justify-center">
                    <span className="px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-bold">
                      Sold Out
                    </span>
                  </div>
                )}
              </div>

              {/* Product Body */}
              <div className="p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-stone-400">
                    {prod.volumeMlOrGm || '100 ml'}
                  </span>
                  <div className="flex items-center gap-1 text-amber-500 font-bold text-[11px]">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{prod.rating}</span>
                    <span className="text-stone-400 text-[9px]">({prod.reviewCount})</span>
                  </div>
                </div>

                <h4
                  onClick={() => onSelectProduct(prod)}
                  className="font-bold text-stone-900 line-clamp-2 hover:text-[#8C2D4A] transition-colors cursor-pointer leading-snug"
                >
                  {prod.name}
                </h4>

                <p className="text-[11px] text-stone-500 line-clamp-2 leading-relaxed">
                  {prod.shortDescription}
                </p>
              </div>
            </div>

            {/* Price & Add to Cart Footer */}
            <div className="p-4 pt-0">
              <div className="pt-3 border-t border-[#F3EDE2] flex items-center justify-between">
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <strong className="font-serif text-base font-bold text-stone-900">
                      {formatINR(prod.price)}
                    </strong>
                    {prod.originalPrice && (
                      <span className="text-[10px] text-stone-400 line-through font-mono">
                        {formatINR(prod.originalPrice)}
                      </span>
                    )}
                  </div>
                  <span className="text-[9px] text-stone-400 block">Incl. 18% GST</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onSelectProduct(prod)}
                    className="p-2 text-stone-400 hover:text-stone-800 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer"
                    title="View Product Ingredients & Usage"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <Button
                    variant="primary"
                    size="xs"
                    disabled={prod.stock === 0}
                    onClick={() => onAddToCart(prod)}
                  >
                    Add
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
