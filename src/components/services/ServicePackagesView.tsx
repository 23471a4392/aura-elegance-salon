import React from 'react';
import { SalonPackageDetailed } from '../../types/package';
import { LUXURY_PACKAGES_DATA } from '../../data/packagesData';
import { formatINR } from '../../utils/formatters';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Sparkles, Calendar, Check, ArrowRight, ShieldCheck, Tag } from 'lucide-react';

export interface ServicePackagesViewProps {
  packages?: SalonPackageDetailed[];
  onSelectPackage: (pkg: SalonPackageDetailed) => void;
  onBookPackage: (pkg: SalonPackageDetailed) => void;
}

export const ServicePackagesView: React.FC<ServicePackagesViewProps> = ({
  packages = LUXURY_PACKAGES_DATA,
  onSelectPackage,
  onBookPackage,
}) => {
  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-[#FAF7F2] via-white to-amber-50 border border-[#E8DFC8] text-center space-y-3">
        <span className="text-[10px] uppercase font-bold tracking-widest text-[#8C2D4A] px-3 py-1 rounded-full bg-[#8C2D4A]/10 border border-[#8C2D4A]/20">
          Curated Treatment Collections
        </span>
        <h2 className="font-serif text-3xl font-bold text-stone-900">
          Bridal & Wellness Luxury Packages
        </h2>
        <p className="text-xs text-stone-600 max-w-xl mx-auto leading-relaxed">
          Experience transformative multiday beauty rituals. Each bundle combines master styling, clinical facials, caviar hair therapies, and spa nail rituals with exclusive package savings up to 30%.
        </p>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className="group bg-white rounded-3xl border border-[#E8DFC8] hover:border-[#8C2D4A]/50 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Package Banner */}
              <div className="relative h-48 overflow-hidden bg-stone-100">
                <img
                  src={pkg.bannerImage}
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />

                <div className="absolute top-3 left-3 flex gap-1.5">
                  <Badge variant="stone" size="xs">
                    {pkg.category}
                  </Badge>
                  {pkg.isPopular && (
                    <Badge variant="gold" size="xs" withDot>
                      Bestseller
                    </Badge>
                  )}
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                  <span className="flex items-center gap-1 font-bold">
                    <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {pkg.sessionsTotal} Sessions • Valid {pkg.validityDays} Days
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500 text-stone-950 text-[10px] font-extrabold">
                    SAVE {pkg.discountPercentage}%
                  </span>
                </div>
              </div>

              {/* Package Body */}
              <div className="p-6 space-y-4 text-xs">
                <div>
                  <h3
                    onClick={() => onSelectPackage(pkg)}
                    className="font-serif font-bold text-lg text-stone-900 hover:text-[#8C2D4A] transition-colors cursor-pointer"
                  >
                    {pkg.title}
                  </h3>
                  <p className="text-xs text-stone-500 mt-1 leading-relaxed line-clamp-2">
                    {pkg.description}
                  </p>
                </div>

                {/* Inclusions Checklist */}
                <div className="space-y-2 pt-2 border-t border-[#F3EDE2]">
                  <span className="text-[10px] uppercase font-bold text-stone-400 block">
                    Curated Inclusions:
                  </span>
                  <div className="space-y-1.5">
                    {pkg.inclusions.slice(0, 4).map((inc, i) => (
                      <div key={i} className="flex items-start gap-2 text-stone-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="truncate">{inc.serviceName}</span>
                      </div>
                    ))}
                    {pkg.inclusions.length > 4 && (
                      <div className="text-[11px] text-[#8C2D4A] font-semibold pl-5">
                        +{pkg.inclusions.length - 4} more bespoke treatments included
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing & Booking Footer */}
            <div className="p-6 pt-0">
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-stone-400 block">
                    Package Price
                  </span>
                  <div className="flex items-baseline gap-2">
                    <strong className="font-serif text-xl font-bold text-stone-900">
                      {formatINR(pkg.packagePriceINR)}
                    </strong>
                    <span className="text-xs text-stone-400 line-through font-mono">
                      {formatINR(pkg.totalOriginalPriceINR)}
                    </span>
                  </div>
                  <span className="text-[10px] text-emerald-700 font-bold block">
                    You Save {formatINR(pkg.savingsAmountINR)}
                  </span>
                </div>

                <Button
                  variant="primary"
                  size="sm"
                  rightIcon={<ArrowRight className="w-3 h-3" />}
                  onClick={() => onBookPackage(pkg)}
                >
                  Book Bundle
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
