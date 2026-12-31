import React, { useState, useMemo } from 'react';
import { ServiceItemDetailed, CoreServiceCategory } from '../../types/service';
import { SERVICE_CATEGORIES_METADATA } from '../../data/servicesData';
import { SearchBar } from '../ui/SearchBar';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR, formatDurationMinutes } from '../../utils/formatters';
import { Clock, Star, Sparkles, ShieldAlert, ArrowRight, Check } from 'lucide-react';

export interface ServiceCatalogViewProps {
  services: ServiceItemDetailed[];
  onSelectService: (service: ServiceItemDetailed) => void;
  onBookService: (service: ServiceItemDetailed) => void;
}

export const ServiceCatalogView: React.FC<ServiceCatalogViewProps> = ({
  services,
  onSelectService,
  onBookService,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CoreServiceCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [genderFilter, setGenderFilter] = useState<'all' | 'Female' | 'Male'>('all');
  const [maxPrice, setMaxPrice] = useState<number>(10000);

  const filteredServices = useMemo(() => {
    return services.filter((srv) => {
      const matchesCat = selectedCategory === 'all' || srv.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        srv.name.toLowerCase().includes(q) ||
        srv.shortDescription.toLowerCase().includes(q) ||
        srv.categoryDisplayName.toLowerCase().includes(q) ||
        srv.eligibleSpecializations.some((s) => s.toLowerCase().includes(q));

      const matchesGender =
        genderFilter === 'all' || srv.targetGender === 'Unisex' || srv.targetGender === genderFilter;

      const matchesPrice = srv.basePriceINR <= maxPrice;

      return matchesCat && matchesSearch && matchesGender && matchesPrice;
    });
  }, [services, selectedCategory, searchQuery, genderFilter, maxPrice]);

  return (
    <div className="space-y-6">
      {/* Category Navigation Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-[#8C2D4A] text-white shadow-xs'
              : 'bg-white hover:bg-[#FAF7F2] text-stone-700 border border-[#E8DFC8]'
          }`}
        >
          All Treatments ({services.length})
        </button>

        {SERVICE_CATEGORIES_METADATA.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wider transition-all shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-[#8C2D4A] text-white shadow-xs'
                  : 'bg-white hover:bg-[#FAF7F2] text-stone-700 border border-[#E8DFC8]'
              }`}
            >
              <span>{cat.displayName}</span>
            </button>
          );
        })}
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-[#E8DFC8] shadow-xs">
        <div className="flex-1 max-w-md">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search treatments, facials, laser, balayage, waxing..."
          />
        </div>

        <div className="flex items-center gap-4 flex-wrap text-xs text-stone-600">
          {/* Gender Filter */}
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-stone-500">Target:</span>
            <div className="inline-flex p-0.5 bg-stone-100 rounded-lg border border-stone-200">
              {(['all', 'Female', 'Male'] as const).map((g) => (
                <button
                  key={g}
                  onClick={() => setGenderFilter(g)}
                  className={`px-2.5 py-1 text-[11px] font-bold uppercase rounded-md transition-all ${
                    genderFilter === g
                      ? 'bg-white text-[#8C2D4A] shadow-xs'
                      : 'text-stone-500 hover:text-stone-900'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="flex items-center gap-2">
            <span className="font-semibold text-stone-500">Max:</span>
            <input
              type="range"
              min="500"
              max="25000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-24 accent-[#8C2D4A] cursor-pointer"
            />
            <span className="font-mono font-bold text-stone-900">{formatINR(maxPrice)}</span>
          </div>
        </div>
      </div>

      {/* Service Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredServices.map((srv) => (
          <div
            key={srv.id}
            className="group bg-white rounded-3xl border border-[#E8DFC8] hover:border-[#8C2D4A]/50 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
          >
            {/* Treatment Photo Card */}
            <div className="relative h-48 overflow-hidden bg-stone-100">
              <img
                src={srv.imageUrl}
                alt={srv.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />

              <div className="absolute top-3 left-3 flex gap-1.5">
                <Badge variant="stone" size="xs">
                  {srv.categoryDisplayName}
                </Badge>
                {srv.isPopular && (
                  <Badge variant="gold" size="xs" withDot>
                    Signature
                  </Badge>
                )}
              </div>

              {srv.requiresPatchTest && (
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-0.5 rounded-md bg-amber-500 text-stone-950 text-[10px] font-bold flex items-center gap-1 shadow-xs">
                    <ShieldAlert className="w-3 h-3" /> Patch Test 24h
                  </span>
                </div>
              )}

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                <div className="flex items-center gap-1 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{formatDurationMinutes(srv.baseDurationMinutes)}</span>
                </div>
                <div className="flex items-center gap-1 text-amber-300 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-300" />
                  <span>{srv.rating}</span>
                  <span className="text-stone-300 text-[10px]">({srv.reviewCount})</span>
                </div>
              </div>
            </div>

            {/* Treatment Information & Pricing */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h4
                  onClick={() => onSelectService(srv)}
                  className="font-serif font-bold text-base text-stone-900 hover:text-[#8C2D4A] transition-colors cursor-pointer line-clamp-1"
                >
                  {srv.name}
                </h4>
                <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">
                  {srv.shortDescription}
                </p>

                {srv.benefits && srv.benefits.length > 0 && (
                  <div className="space-y-1 pt-1">
                    {srv.benefits.slice(0, 2).map((b, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-[11px] text-stone-600 truncate">
                        <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-stone-400 block">Pricing</span>
                  <div className="font-serif text-lg font-bold text-stone-900">
                    {formatINR(srv.basePriceINR)}
                    {srv.hasVariants && <span className="text-[10px] font-sans font-normal text-stone-500"> onwards</span>}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectService(srv)}
                    className="px-3 py-2 text-xs font-semibold text-stone-600 hover:text-[#8C2D4A] hover:bg-[#FAF7F2] rounded-xl transition-colors cursor-pointer"
                  >
                    Details
                  </button>
                  <Button
                    variant="primary"
                    size="xs"
                    rightIcon={<ArrowRight className="w-3 h-3" />}
                    onClick={() => onBookService(srv)}
                  >
                    Book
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
