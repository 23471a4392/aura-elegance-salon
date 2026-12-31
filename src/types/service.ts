export type CoreServiceCategory =
  | 'haircuts'
  | 'hair_styling'
  | 'hair_colouring'
  | 'hair_spa'
  | 'facial'
  | 'cleanup'
  | 'facial_cleanup'
  | 'manicure'
  | 'pedicure'
  | 'manicure_pedicure'
  | 'waxing'
  | 'threading'
  | 'laser'
  | 'laser_hair_reduction'
  | 'makeup'
  | 'makeup_styling'
  | 'bridal_makeup'
  | 'nail_services'
  | 'skin_care'
  | 'luxury_packages'
  | 'mens_grooming'
  | string;

export interface ServiceVariant {
  id: string;
  name: string;
  durationMinutes: number;
  priceINR: number;
  extraConsumableUsageMl?: number;
}

export interface ConsumableFormulaItem {
  inventoryItemId?: string;
  itemId?: string;
  itemName: string;
  requiredQuantity?: number;
  standardDosageGramsOrMl?: number;
  unit?: 'ml' | 'gm' | 'strips' | 'capsules' | 'sheets' | 'pieces' | 'packs' | 'units' | string;
  unitOfMeasure?: 'ml' | 'gm' | 'strips' | 'capsules' | 'sheets' | 'pieces' | 'packs' | 'units' | string;
  estimatedCostINR: number;
  preparationInstructions?: string;
}

export interface ServiceTreatmentStep {
  stepNumber: number;
  title: string;
  durationMinutes: number;
  description: string;
  productsUsed?: string[];
}

export interface ServiceItemDetailed {
  id: string;
  code: string; // e.g. "SRV-LAS-01"
  name: string;
  category: CoreServiceCategory;
  categoryDisplayName: string;
  subcategory?: string;
  bodyAreaOrType?: string;
  shortDescription: string;
  longDescription: string;
  basePriceINR: number;
  baseDurationMinutes: number;
  hasVariants: boolean;
  variants?: ServiceVariant[];
  targetGender: 'Female' | 'Male' | 'Unisex';
  eligibleSpecializations: string[];
  requiresPatchTest: boolean;
  patchTestHoursBefore: number;
  contraindications: string[];
  benefits: string[];
  treatmentSteps: ServiceTreatmentStep[];
  consumableRecipe: ConsumableFormulaItem[];
  aftercareInstructions: string[];
  recommendedFrequencyDays: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  galleryImages?: string[];
  isPopular: boolean;
  isSeasonalFeatured: boolean;
  isActive: boolean;
  sacCode: string; // HSN/SAC Code for invoicing e.g. "999721"
  taxRatePercentage: number; // 18% GST
}

export interface ServiceCategorySummary {
  id: CoreServiceCategory;
  displayName: string;
  tagline: string;
  iconName: string;
  bannerImage: string;
  totalServicesCount: number;
  startingPriceINR: number;
  leadSpecialistRole: string;
}

export interface ServiceSearchFilterCriteria {
  searchQuery: string;
  category: CoreServiceCategory | 'all';
  targetGender: 'all' | 'Female' | 'Male' | 'Unisex';
  priceRange: [number, number];
  maxDurationMinutes: number;
  requiresPatchTest?: boolean;
  specialistId?: string;
  sortBy: 'popularity' | 'price_low' | 'price_high' | 'duration_short' | 'rating';
}
