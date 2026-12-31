export interface SalonBranchSuite {
  id: string;
  name: string;
  suiteType: 'Laser Suite' | 'Facial Chamber' | 'Hair Couture Station' | 'Nail Bar Station' | 'Bridal Lounge' | 'Spa Room';
  capacity: number;
  equipmentInstalled: string[];
  isOperational: boolean;
  assignedSpecialistIds?: string[];
}

export interface BranchHoliday {
  date: string;
  title: string; // e.g. "Kannada Rajyotsava", "Diwali Festival", "Annual Facility Overhaul"
  isFullDayClosure: boolean;
  specialHours?: string;
}

export interface SalonBranchDetailed {
  id: string;
  code: string; // e.g. "BLR-IND-01"
  name: string; // e.g. "Aura Elegance - Indiranagar 100ft Flagship"
  city: string; // "Bengaluru"
  locality: string; // "Indiranagar"
  address: string;
  landmark: string;
  pincode: string;
  contactNumber: string;
  conciergeEmail: string;
  googleMapsEmbedUrl?: string;
  bannerImage: string;
  galleryImages: string[];
  workingHours: {
    weekdays: string; // "09:00 AM - 08:00 PM"
    weekends: string; // "08:30 AM - 09:00 PM"
  };
  amenities: string[];
  branchManagerId: string;
  branchManagerName: string;
  totalStylingChairs: number;
  totalPrivateSuites: number;
  suites: SalonBranchSuite[];
  holidaysCalendar: BranchHoliday[];
  assignedStaffIds: string[];
  isActive: boolean;
  openingYear: number;
  safetyRating: string; // "ISO 9001:2015 & Clinical Autoclave Certified"
}

export interface BranchOperationalSummary {
  branchId: string;
  branchName: string;
  todayBookingsCount: number;
  staffPresentCount: number;
  totalChairsCount: number;
  chairsOccupiedCount: number;
  currentDayRevenueINR: number;
  monthToDateRevenueINR: number;
  clientSatisfactionScore: number;
}
