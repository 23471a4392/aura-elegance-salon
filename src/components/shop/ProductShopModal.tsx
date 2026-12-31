import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product, ProductCategory } from '../../types';
import {
  X,
  Search,
  SlidersHorizontal,
  Star,
  ShoppingBag,
  Check,
  Heart,
  Truck,
  ShieldCheck,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface ProductShopModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCart: () => void;
  onRequireLogin?: (message: string) => void;
}

const CATEGORIES: { id: ProductCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'hair_care', label: 'Hair Care' },
  { id: 'skin_care', label: 'Skin Care' },
  { id: 'hair_styling', label: 'Hair Styling' },
  { id: 'face_care', label: 'Face Care' },
  { id: 'makeup', label: 'Makeup' },
  { id: 'body_care', label: 'Body Care' },
  { id: 'nail_care', label: 'Nail Care' },
  { id: 'beauty_accessories', label: 'Accessories' },
];

export const ProductShopModal: React.FC<ProductShopModalProps> = ({
  isOpen,
  onClose,
  onOpenCart,
  onRequireLogin,
}) => {
  const { products, addToCart, cartCount, currentUser } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [addedAnimationId, setAddedAnimationId] = useState<string | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);

  if (!isOpen) return null;

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentUser) {
      if (onRequireLogin) onRequireLogin('Please login to save products to your wishlist.');
      return;
    }
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (product: Product, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!currentUser) {
      if (onRequireLogin) onRequireLogin('Please login to add products to your shopping bag.');
      return;
    }
    addToCart(product, 1);
    setAddedAnimationId(product.id);
    setTimeout(() => setAddedAnimationId(null), 1200);
  };

  // Filter and sort products
  const filteredProducts = products
    .filter((p) => {
      const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
      const matchSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    })
    .sort((a, b) => {
      const priceA = a.price * (1 - a.discount / 100);
      const priceB = b.price * (1 - b.discount / 100);
      if (sortBy === 'price-low') return priceA - priceB;
      if (sortBy === 'price-high') return priceB - priceA;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#E8DFC8] flex flex-col h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#2D2422] text-[#F3EDE2] border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#8C2D4A] flex items-center justify-center text-[#D4AF37]">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg tracking-wide text-white">
                Aura Elegance Boutique
              </h3>
              <p className="text-xs text-[#D4AF37]">
                Authentic Salon-Grade Luxury Skincare, Haircare & Beauty Products
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-3.5 py-1.5 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-semibold rounded-xl transition-all shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Cart ({cartCount})</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="p-4 bg-[#FAF7F2] border-b border-[#E8DFC8] flex flex-wrap gap-3 items-center justify-between">
          {/* Search Box */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search salon brands, hair serums, creams, cosmetics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white rounded-xl border border-stone-300 text-xs text-stone-900 focus:outline-none focus:border-[#8C2D4A]"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 text-xs">
            <SlidersHorizontal className="w-3.5 h-3.5 text-stone-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white border border-stone-300 rounded-xl px-3 py-2 text-stone-800 focus:outline-none focus:border-[#8C2D4A]"
            >
              <option value="featured">Featured Collection</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="px-6 py-2.5 bg-white border-b border-[#E8DFC8] flex items-center gap-2 overflow-x-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#8C2D4A] text-white shadow-sm'
                  : 'bg-[#FAF7F2] text-stone-600 hover:bg-[#F3EDE2] border border-[#E8DFC8]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#FAF7F2]">
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center text-stone-400">
              <ShoppingBag className="w-12 h-12 mx-auto text-stone-300 mb-3" />
              <p className="font-serif text-lg text-stone-700">No products found</p>
              <p className="text-xs text-stone-500">
                Try clearing your search terms or picking another category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredProducts.map((product) => {
                const discountedPrice = Math.round(
                  product.price * (1 - product.discount / 100)
                );
                const isWishlisted = wishlist.includes(product.id);
                const isJustAdded = addedAnimationId === product.id;

                return (
                  <div
                    key={product.id}
                    onClick={() => setSelectedProduct(product)}
                    className="group bg-white rounded-xl border border-[#E8DFC8] overflow-hidden flex flex-col hover:shadow-lg transition-all cursor-pointer"
                  >
                    {/* Image Area */}
                    <div className="relative aspect-square overflow-hidden bg-stone-100">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.discount > 0 && (
                        <div className="absolute top-2 left-2 bg-[#8C2D4A] text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow">
                          {product.discount}% OFF
                        </div>
                      )}
                      <button
                        onClick={(e) => toggleWishlist(product.id, e)}
                        className={`absolute top-2 right-2 p-1.5 rounded-full backdrop-blur-md transition-colors ${
                          isWishlisted
                            ? 'bg-rose-50 text-rose-600'
                            : 'bg-white/80 text-stone-400 hover:text-rose-600'
                        }`}
                      >
                        <Heart
                          className={`w-4 h-4 ${isWishlisted ? 'fill-rose-600' : ''}`}
                        />
                      </button>
                    </div>

                    {/* Content */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-[10px] uppercase font-semibold text-stone-400 tracking-wider">
                          {product.brand}
                        </div>
                        <h4 className="font-bold text-xs text-stone-900 line-clamp-2 mt-0.5 mb-1.5">
                          {product.name}
                        </h4>
                        <div className="flex items-center gap-1.5 text-[11px] text-stone-500 mb-2">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span className="font-medium text-stone-700">{product.rating}</span>
                          <span>({product.reviewsCount})</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-[#F3EDE2] flex items-center justify-between mt-auto">
                        <div>
                          <div className="text-sm font-bold text-[#8C2D4A]">
                            ₹{discountedPrice.toLocaleString('en-IN')}
                          </div>
                          {product.discount > 0 && (
                            <div className="text-[10px] text-stone-400 line-through">
                              ₹{product.price.toLocaleString('en-IN')}
                            </div>
                          )}
                        </div>

                        <button
                          onClick={(e) => handleAddToCart(product, e)}
                          disabled={product.stock === 0}
                          className={`p-2 rounded-lg transition-all ${
                            isJustAdded
                              ? 'bg-emerald-600 text-white'
                              : product.stock === 0
                              ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                              : 'bg-[#FAF7F2] border border-[#E8DFC8] text-[#8C2D4A] hover:bg-[#8C2D4A] hover:text-white'
                          }`}
                        >
                          {isJustAdded ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <ShoppingBag className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Product Quick-View Detail Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#E8DFC8] flex flex-col md:flex-row">
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-3 right-3 z-10 p-1.5 text-stone-400 hover:text-stone-800 bg-white/80 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="md:w-1/2 aspect-square md:aspect-auto bg-stone-100">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 md:w-1/2 flex flex-col justify-between bg-[#FAF7F2]">
                <div>
                  <span className="text-[11px] uppercase font-bold text-[#8C2D4A] tracking-wider">
                    {selectedProduct.brand}
                  </span>
                  <h3 className="font-serif font-bold text-lg text-stone-900 mt-1 mb-2">
                    {selectedProduct.name}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-stone-600 mb-3">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="font-semibold">{selectedProduct.rating}</span>
                    <span>({selectedProduct.reviewsCount} verified reviews)</span>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed mb-4">
                    {selectedProduct.description}
                  </p>

                  <div className="space-y-2 mb-4 text-xs text-stone-600">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-[#D4AF37]" />
                      <span>Complimentary shipping on orders above ₹999</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                      <span>100% Genuine Salon Sourced Formula</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-xl font-bold text-[#8C2D4A]">
                      ₹
                      {Math.round(
                        selectedProduct.price * (1 - selectedProduct.discount / 100)
                      ).toLocaleString('en-IN')}
                    </span>
                    {selectedProduct.discount > 0 && (
                      <span className="text-xs text-stone-400 line-through">
                        ₹{selectedProduct.price.toLocaleString('en-IN')}
                      </span>
                    )}
                    <span className="text-xs text-emerald-700 font-semibold">
                      {selectedProduct.stock > 0 ? `${selectedProduct.stock} in stock` : 'Out of stock'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        handleAddToCart(selectedProduct);
                        setSelectedProduct(null);
                        onOpenCart();
                      }}
                      className="flex-1 py-3 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white font-semibold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Add to Cart & Checkout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
