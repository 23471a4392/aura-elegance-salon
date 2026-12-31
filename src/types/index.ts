export type UserRole = 
  | 'customer' 
  | 'beautician' 
  | 'receptionist' 
  | 'manager' 
  | 'ceo' 
  | 'cleaning';

export type BeauticianSpecialization =
  | 'Laser Specialist'
  | 'Skin Specialist'
  | 'Hair Specialist'
  | 'Waxing Specialist'
  | 'Threading Specialist'
  | 'Makeup Artist'
  | 'Nail Specialist'
  | 'Bridal Specialist';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar: string;
  specialization?: BeauticianSpecialization;
  rating?: number;
  dob?: string;
  gender?: 'Female' | 'Male' | 'Other';
  address?: string;
  preferences?: string[];
  commissionRate?: number; // e.g. 15%
  workingDays?: string[]; // e.g. ['Monday', 'Tuesday', ...]
  shiftHours?: string;
  isAvailableToday?: boolean;
  password?: string;
}

export type ServiceCategory =
  | 'laser'
  | 'waxing'
  | 'threading'
  | 'haircuts'
  | 'hair_services'
  | 'facial'
  | 'manicure_pedicure'
  | 'makeup_bridal'
  | 'skin_care';

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  bodyAreaOrType?: string;
  description: string;
  price: number;
  durationMinutes: number;
  eligibleSpecializations: BeauticianSpecialization[];
  image: string;
  rating: number;
  reviewsCount: number;
  isPopular?: boolean;
}

export type BookingStatus =
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'rescheduled'
  | 'confirmed'
  | 'customer_arrived'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'no_show';

export interface Appointment {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  serviceId: string;
  serviceName: string;
  serviceCategory: ServiceCategory;
  servicePrice: number;
  serviceDuration: number;
  beauticianId: string;
  beauticianName: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "10:00 AM"
  specialRequest?: string;
  status: BookingStatus;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  notes?: string;
  rejectionReason?: string;
}

export type BillStatus =
  | 'draft'
  | 'in_progress'
  | 'final'
  | 'paid'
  | 'partially_paid'
  | 'failed'
  | 'refunded';

export type PaymentMethod = 'cash' | 'upi' | 'card' | 'net_banking';

export interface BillItem {
  id: string;
  name: string;
  type: 'service' | 'product';
  price: number;
  quantity: number;
  beauticianName?: string;
}

export interface Bill {
  id: string;
  invoiceNumber: string;
  appointmentId?: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  items: BillItem[];
  subtotal: number;
  discountAmount: number;
  taxAmount: number; // 18% GST
  grandTotal: number;
  status: BillStatus;
  paymentMethod?: PaymentMethod;
  createdAt: string;
  paidAt?: string;
}

export type AttendanceStatus =
  | 'present'
  | 'absent'
  | 'late'
  | 'half_day'
  | 'leave'
  | 'weekly_off';

export interface AttendanceRecord {
  id: string;
  userId?: string;
  staffId?: string;
  userName?: string;
  staffName?: string;
  role: UserRole | string;
  date: string;
  checkIn?: string;
  checkInTime?: string;
  checkOut?: string;
  checkOutTime?: string;
  durationHours?: number;
  status: AttendanceStatus | string;
  notes?: string;
  workingDuration?: string;
  isCompleted?: boolean;
}

export type LeaveStatus = 'pending' | 'approved' | 'rejected' | 'Pending' | 'Approved' | 'Rejected';

export interface LeaveRequest {
  id?: string;
  employeeId: string;
  employeeName: string;
  employeeRole?: UserRole | string;
  leaveType: 'Casual' | 'Sick' | 'Earned' | 'Emergency' | 'Paid' | string;
  fromDate: string;
  toDate: string;
  daysCount?: number;
  reason: string;
  status: LeaveStatus | string;
  appliedAt?: string;
  createdAt?: string;
  reviewedAt?: string;
  reviewedBy?: string;
  managerNote?: string;
}

export interface CustomerFeedback {
  id: string;
  appointmentId: string;
  customerId: string;
  customerName: string;
  serviceName: string;
  beauticianId: string;
  beauticianName: string;
  rating: number; // 1 to 5
  comment: string;
  isComplaint?: boolean;
  complaintText?: string;
  complaintStatus?: 'pending' | 'resolved';
  managerResponse?: string;
  date: string;
}

export type StaffReviewType =
  | 'appreciation'
  | 'warning'
  | 'salary_increment'
  | 'termination_recommendation';

export interface StaffReview {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeRole: UserRole;
  type: StaffReviewType;
  title: string;
  reason: string;
  evidence?: string;
  recommendedBy: string;
  recommendedDate: string;
  status: 'pending_ceo' | 'ceo_approved' | 'ceo_rejected' | 'active';
  ceoNotes?: string;
}

export interface CleaningTask {
  id: string;
  areaName: string;
  description: string;
  assignedToId: string;
  assignedToName: string;
  shift: 'Morning' | 'Afternoon' | 'Evening';
  status: 'assigned' | 'in_progress' | 'completed';
  assignedAt: string;
  completedAt?: string;
  verifiedByManager?: boolean;
}

export type ProductCategory =
  | 'skin_care'
  | 'hair_care'
  | 'makeup'
  | 'face_care'
  | 'body_care'
  | 'hair_styling'
  | 'nail_care'
  | 'beauty_accessories';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  description: string;
  price: number;
  discount: number;
  stock: number;
  image: string;
  rating: number;
  reviewsCount: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'Retail Product' | 'Salon Consumable' | 'Sanitization & Cleaning' | 'Laser & Tech Supplies';
  currentStock: number;
  minThreshold: number;
  unit: string;
  lastRestocked: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'packed'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'returned'
  | 'refunded';

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  grandTotal: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  orderDate: string;
  trackingTimeline: {
    status: OrderStatus;
    timestamp: string;
    note: string;
  }[];
}

export interface AppNotification {
  id: string;
  targetRole: UserRole | 'all';
  targetUserId?: string;
  title: string;
  message: string;
  type: 'booking' | 'leave' | 'billing' | 'feedback' | 'inventory' | 'staff' | 'system';
  linkAction?: string;
  createdAt: string;
  isRead: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

// Re-export comprehensive domain models
export * from './customer';
export * from './appointment';
export * from './service';
export * from './staff';
export * from './branch';
export * from './package';
export * from './billing';
export * from './inventory';
export * from './analytics';
