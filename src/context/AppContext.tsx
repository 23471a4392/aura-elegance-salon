import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  UserRole,
  Service,
  Appointment,
  Bill,
  PaymentMethod,
  AttendanceRecord,
  AttendanceStatus,
  LeaveRequest,
  CustomerFeedback,
  StaffReview,
  CleaningTask,
  Product,
  InventoryItem,
  Order,
  AppNotification,
  CartItem
} from '../types';
import {
  INITIAL_USERS,
  INITIAL_SERVICES,
  INITIAL_PRODUCTS,
  INITIAL_INVENTORY,
  INITIAL_APPOINTMENTS,
  INITIAL_BILLS,
  INITIAL_ATTENDANCE,
  INITIAL_LEAVES,
  INITIAL_FEEDBACK,
  INITIAL_STAFF_REVIEWS,
  INITIAL_CLEANING_TASKS,
  INITIAL_ORDERS,
  INITIAL_NOTIFICATIONS
} from '../data/seedData';

interface AppContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  setCurrentUser: (user: User | null) => void;
  login: (email: string, password: string) => { success: boolean; message: string; user?: User };
  logout: () => void;

  users: User[];
  services: Service[];
  appointments: Appointment[];
  bills: Bill[];
  attendance: AttendanceRecord[];
  leaves: LeaveRequest[];
  feedbacks: CustomerFeedback[];
  staffReviews: StaffReview[];
  cleaningTasks: CleaningTask[];
  products: Product[];
  inventory: InventoryItem[];
  orders: Order[];
  notifications: AppNotification[];
  cart: CartItem[];

  // Notification methods
  addNotification: (notif: Omit<AppNotification, 'id' | 'createdAt' | 'isRead'>) => void;
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
  unreadCountForCurrentRole: number;

  // Booking methods
  createBooking: (booking: {
    serviceId: string;
    beauticianId: string;
    date: string;
    timeSlot: string;
    customerName: string;
    customerPhone: string;
    specialRequest?: string;
  }) => { success: boolean; message: string; appointment?: Appointment };
  acceptBooking: (appointmentId: string) => void;
  rejectBooking: (appointmentId: string, reason?: string) => void;
  markCustomerArrived: (appointmentId: string) => void;
  startService: (appointmentId: string) => void;
  completeService: (appointmentId: string, notes?: string) => void;
  cancelBooking: (appointmentId: string, reason?: string) => void;

  // Billing methods
  createBill: (billData: Omit<Bill, 'id' | 'createdAt'>) => Bill;
  recordPayment: (billId: string, paymentMethod: PaymentMethod) => void;
  activeBillForAppointment: (appointmentId: string) => Bill | undefined;

  // Attendance & Leaves with live system timestamps
  checkIn: (userId?: string) => { success: boolean; message: string };
  checkOut: (userId?: string) => { success: boolean; message: string; duration?: string };
  applyLeave: (leaveData: {
    employeeId: string;
    leaveType: LeaveRequest['leaveType'];
    fromDate: string;
    toDate: string;
    reason: string;
  }) => { success: boolean; message: string };
  approveLeave: (leaveId: string, managerNote?: string) => void;
  rejectLeave: (leaveId: string, managerNote?: string) => void;

  // Feedback
  submitFeedback: (feedback: {
    appointmentId: string;
    rating: number;
    comment: string;
    isComplaint?: boolean;
    complaintText?: string;
  }) => void;
  respondToFeedback: (feedbackId: string, response: string) => void;
  resolveComplaint: (feedbackId: string) => void;

  // Staff Performance
  createStaffReview: (review: {
    employeeId: string;
    type: StaffReview['type'];
    title: string;
    reason: string;
    evidence?: string;
  }) => void;
  ceoApproveReview: (reviewId: string, notes?: string) => void;
  ceoRejectReview: (reviewId: string, notes?: string) => void;

  // Cleaning
  updateCleaningTaskStatus: (taskId: string, status: CleaningTask['status']) => void;
  verifyCleaningTask: (taskId: string) => void;

  // Inventory
  restockInventory: (itemId: string, quantity: number) => void;

  // E-Commerce
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  placeOrder: (deliveryAddress: string, paymentMethod: PaymentMethod) => Order;

  // Helper
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'aura_elegance_salon_v2';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load saved state or default to seed data
  const loadInitialData = () => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load local storage data', e);
    }
    return null;
  };

  const savedData = loadInitialData();

  const [users, setUsers] = useState<User[]>(savedData?.users || INITIAL_USERS);
  // Default to guest (null) so visitors land on the public landing page until they authenticate
  const [currentUser, setCurrentUser] = useState<User | null>(
    savedData?.currentUser !== undefined ? savedData.currentUser : null
  );

  const [services] = useState<Service[]>(savedData?.services || INITIAL_SERVICES);
  const [appointments, setAppointments] = useState<Appointment[]>(savedData?.appointments || INITIAL_APPOINTMENTS);
  const [bills, setBills] = useState<Bill[]>(savedData?.bills || INITIAL_BILLS);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(savedData?.attendance || INITIAL_ATTENDANCE);
  const [leaves, setLeaves] = useState<LeaveRequest[]>(savedData?.leaves || INITIAL_LEAVES);
  const [feedbacks, setFeedbacks] = useState<CustomerFeedback[]>(savedData?.feedbacks || INITIAL_FEEDBACK);
  const [staffReviews, setStaffReviews] = useState<StaffReview[]>(savedData?.staffReviews || INITIAL_STAFF_REVIEWS);
  const [cleaningTasks, setCleaningTasks] = useState<CleaningTask[]>(savedData?.cleaningTasks || INITIAL_CLEANING_TASKS);
  const [products, setProducts] = useState<Product[]>(savedData?.products || INITIAL_PRODUCTS);
  const [inventory, setInventory] = useState<InventoryItem[]>(savedData?.inventory || INITIAL_INVENTORY);
  const [orders, setOrders] = useState<Order[]>(savedData?.orders || INITIAL_ORDERS);
  const [notifications, setNotifications] = useState<AppNotification[]>(savedData?.notifications || INITIAL_NOTIFICATIONS);
  const [cart, setCart] = useState<CartItem[]>(savedData?.cart || []);

  // Sync to local storage on changes
  useEffect(() => {
    try {
      const dataToSave = {
        users,
        currentUser,
        services,
        appointments,
        bills,
        attendance,
        leaves,
        feedbacks,
        staffReviews,
        cleaningTasks,
        products,
        inventory,
        orders,
        notifications,
        cart,
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dataToSave));
    } catch (e) {
      console.error('Failed to save to local storage', e);
    }
  }, [
    users,
    currentUser,
    services,
    appointments,
    bills,
    attendance,
    leaves,
    feedbacks,
    staffReviews,
    cleaningTasks,
    products,
    inventory,
    orders,
    notifications,
    cart,
  ]);

  // LOGIN & AUTHENTICATION
  const login = (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password.trim();

    // Check if email matches any registered user
    const existingUser = users.find((u) => u.email.toLowerCase() === cleanEmail);

    if (existingUser) {
      // Check password
      if (existingUser.password && existingUser.password !== cleanPass) {
        return {
          success: false,
          message: 'Invalid password. Please check your credentials and try again.',
        };
      }
      setCurrentUser(existingUser);
      return { success: true, message: `Welcome back, ${existingUser.name}!`, user: existingUser };
    }

    // REQUIREMENT 6: Default Customer Redirection
    // If user enters an email that does not belong to any registered staff account,
    // treat that account as a CUSTOMER account!
    // Staff roles must ONLY be accessible through their designated credentials.
    const nameFromEmail = cleanEmail.split('@')[0]
      .split(/[._-]/)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ') || 'Valued Customer';

    const newCustomerUser: User = {
      id: `user-c-${Date.now()}`,
      name: nameFromEmail,
      email: cleanEmail,
      phone: '+91 98' + Math.floor(10000000 + Math.random() * 90000000),
      role: 'customer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      gender: 'Female',
      address: 'Bengaluru, Karnataka',
      preferences: ['Organic beauty treatments'],
      password: cleanPass || 'Customer@123',
    };

    setUsers((prev) => [newCustomerUser, ...prev]);
    setCurrentUser(newCustomerUser);

    return {
      success: true,
      message: `Welcome, ${newCustomerUser.name}! Your customer account has been created.`,
      user: newCustomerUser,
    };
  };

  const logout = () => {
    setCurrentUser(null);
    setCart([]);
  };

  // Notification Helpers
  const addNotification = (notif: Omit<AppNotification, 'id' | 'createdAt' | 'isRead'>) => {
    const newNotif: AppNotification = {
      ...notif,
      id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      createdAt: new Date().toISOString(),
      isRead: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const clearAllNotifications = () => {
    if (!currentUser) return;
    setNotifications((prev) =>
      prev.map((n) => {
        const isMatch =
          n.targetRole === 'all' ||
          n.targetRole === currentUser.role ||
          n.targetUserId === currentUser.id;
        return isMatch ? { ...n, isRead: true } : n;
      })
    );
  };

  const unreadCountForCurrentRole = currentUser
    ? notifications.filter((n) => {
        const isTarget =
          n.targetRole === 'all' ||
          n.targetRole === currentUser.role ||
          n.targetUserId === currentUser.id;
        return isTarget && !n.isRead;
      }).length
    : 0;

  // Booking Flow
  const createBooking = ({
    serviceId,
    beauticianId,
    date,
    timeSlot,
    customerName,
    customerPhone,
    specialRequest,
  }: {
    serviceId: string;
    beauticianId: string;
    date: string;
    timeSlot: string;
    customerName: string;
    customerPhone: string;
    specialRequest?: string;
  }) => {
    if (!currentUser) {
      return { success: false, message: 'Please login to book an appointment.' };
    }

    const service = services.find((s) => s.id === serviceId);
    const beautician = users.find((u) => u.id === beauticianId);

    if (!service || !beautician) {
      return { success: false, message: 'Invalid service or beautician selected.' };
    }

    // Check if beautician is on approved leave for that date
    const onLeave = leaves.some(
      (l) =>
        l.employeeId === beauticianId &&
        l.status === 'approved' &&
        date >= l.fromDate &&
        date <= l.toDate
    );
    if (onLeave) {
      return {
        success: false,
        message: `${beautician.name} is on approved leave on ${date}. Please choose another specialist or date.`,
      };
    }

    // Check weekly off
    const bookingDateObj = new Date(date);
    const dayName = bookingDateObj.toLocaleDateString('en-US', { weekday: 'long' });
    if (beautician.workingDays && !beautician.workingDays.includes(dayName)) {
      return {
        success: false,
        message: `${beautician.name} has a scheduled weekly off on ${dayName}s.`,
      };
    }

    // Check if slot already booked for that beautician (Double booking prevention)
    const existingConflict = appointments.some(
      (a) =>
        a.beauticianId === beauticianId &&
        a.date === date &&
        a.timeSlot === timeSlot &&
        a.status !== 'cancelled' &&
        a.status !== 'rejected'
    );
    if (existingConflict) {
      return {
        success: false,
        message: `${beautician.name} is already booked at ${timeSlot} on ${date}. Please choose another time.`,
      };
    }

    const newAppointment: Appointment = {
      id: `apt-${Date.now()}`,
      customerId: currentUser.id,
      customerName: customerName || currentUser.name,
      customerPhone: customerPhone || currentUser.phone,
      serviceId: service.id,
      serviceName: service.name,
      serviceCategory: service.category,
      servicePrice: service.price,
      serviceDuration: service.durationMinutes,
      beauticianId: beautician.id,
      beauticianName: beautician.name,
      date,
      timeSlot,
      specialRequest,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    setAppointments((prev) => [newAppointment, ...prev]);

    // Targeted notification to the relevant beautician only
    addNotification({
      targetRole: 'beautician',
      targetUserId: beautician.id,
      title: 'New Booking Request',
      message: `New booking request from ${newAppointment.customerName} for ${service.name} on ${date} at ${timeSlot}.`,
      type: 'booking',
    });

    // Notify customer
    addNotification({
      targetRole: 'customer',
      targetUserId: currentUser.id,
      title: 'Booking Request Submitted',
      message: `Your booking request for ${service.name} with ${beautician.name} on ${date} at ${timeSlot} is awaiting beautician confirmation.`,
      type: 'booking',
    });

    return { success: true, message: 'Booking request sent successfully!', appointment: newAppointment };
  };

  const acceptBooking = (appointmentId: string) => {
    const apt = appointments.find((a) => a.id === appointmentId);
    if (!apt) return;

    setAppointments((prev) =>
      prev.map((a) => (a.id === appointmentId ? { ...a, status: 'accepted' } : a))
    );

    // Notify Customer
    addNotification({
      targetRole: 'customer',
      targetUserId: apt.customerId,
      title: 'Appointment Confirmed! ✨',
      message: `Your appointment for ${apt.serviceName} has been accepted by ${apt.beauticianName} for ${apt.date} at ${apt.timeSlot}.`,
      type: 'booking',
    });
  };

  const rejectBooking = (appointmentId: string, reason?: string) => {
    const apt = appointments.find((a) => a.id === appointmentId);
    if (!apt) return;

    setAppointments((prev) =>
      prev.map((a) =>
        a.id === appointmentId ? { ...a, status: 'rejected', rejectionReason: reason || 'Beautician unavailable at this time.' } : a
      )
    );

    // Notify Customer
    addNotification({
      targetRole: 'customer',
      targetUserId: apt.customerId,
      title: 'Appointment Request Update',
      message: `Your appointment request for ${apt.serviceName} was rejected. ${reason ? `Reason: ${reason}` : 'Please choose an alternate slot.'}`,
      type: 'booking',
    });

    // Notify Manager about rejected booking
    addNotification({
      targetRole: 'manager',
      title: 'Booking Rejected by Staff',
      message: `${apt.beauticianName} rejected appointment from ${apt.customerName} for ${apt.serviceName} on ${apt.date}.`,
      type: 'booking',
    });
  };

  const markCustomerArrived = (appointmentId: string) => {
    const apt = appointments.find((a) => a.id === appointmentId);
    if (!apt) return;

    setAppointments((prev) =>
      prev.map((a) => (a.id === appointmentId ? { ...a, status: 'customer_arrived' } : a))
    );

    // Notify assigned beautician
    addNotification({
      targetRole: 'beautician',
      targetUserId: apt.beauticianId,
      title: 'Customer Arrived in Lobby',
      message: `${apt.customerName} has arrived at the salon for ${apt.serviceName}. You can now start the service.`,
      type: 'booking',
    });
  };

  const startService = (appointmentId: string) => {
    const apt = appointments.find((a) => a.id === appointmentId);
    if (!apt) return;

    const startedTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setAppointments((prev) =>
      prev.map((a) =>
        a.id === appointmentId
          ? { ...a, status: 'in_progress', startedAt: new Date().toISOString() }
          : a
      )
    );

    // Create or update Draft / In-Progress Bill
    const existingBill = bills.find((b) => b.appointmentId === appointmentId);
    if (!existingBill) {
      const subtotal = apt.servicePrice;
      const discountAmount = 0;
      const taxAmount = Math.round(subtotal * 0.18);
      const grandTotal = subtotal - discountAmount + taxAmount;

      const newBill: Bill = {
        id: `bill-${Date.now()}`,
        invoiceNumber: `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        appointmentId,
        customerId: apt.customerId,
        customerName: apt.customerName,
        customerPhone: apt.customerPhone,
        items: [
          {
            id: `bi-${Date.now()}`,
            name: apt.serviceName,
            type: 'service',
            price: apt.servicePrice,
            quantity: 1,
            beauticianName: apt.beauticianName,
          },
        ],
        subtotal,
        discountAmount,
        taxAmount,
        grandTotal,
        status: 'in_progress',
        createdAt: new Date().toISOString(),
      };
      setBills((prev) => [newBill, ...prev]);
    } else {
      setBills((prev) =>
        prev.map((b) =>
          b.appointmentId === appointmentId ? { ...b, status: 'in_progress' } : b
        )
      );
    }

    // Notify Receptionist
    addNotification({
      targetRole: 'receptionist',
      title: 'Service In Progress',
      message: `${apt.beauticianName} started ${apt.serviceName} for ${apt.customerName} at ${startedTime}. Bill set to In-Progress.`,
      type: 'billing',
    });
  };

  const completeService = (appointmentId: string, notes?: string) => {
    const apt = appointments.find((a) => a.id === appointmentId);
    if (!apt) return;

    setAppointments((prev) =>
      prev.map((a) =>
        a.id === appointmentId
          ? {
              ...a,
              status: 'completed',
              completedAt: new Date().toISOString(),
              notes: notes || a.notes,
            }
          : a
      )
    );

    // Update bill to Final Bill
    setBills((prev) =>
      prev.map((b) =>
        b.appointmentId === appointmentId && b.status !== 'paid'
          ? { ...b, status: 'final' }
          : b
      )
    );

    // Notify Customer to pay & give feedback
    addNotification({
      targetRole: 'customer',
      targetUserId: apt.customerId,
      title: 'Service Completed! ✨',
      message: `Your ${apt.serviceName} with ${apt.beauticianName} is complete. Your final bill is ready at the front desk, and you can share your feedback!`,
      type: 'billing',
    });

    // Notify Receptionist that bill is ready for payment
    addNotification({
      targetRole: 'receptionist',
      title: 'Final Bill Ready for Payment',
      message: `Service completed for ${apt.customerName} by ${apt.beauticianName}. Ready to collect payment & issue receipt.`,
      type: 'billing',
    });
  };

  const cancelBooking = (appointmentId: string, reason?: string) => {
    const apt = appointments.find((a) => a.id === appointmentId);
    if (!apt) return;

    setAppointments((prev) =>
      prev.map((a) => (a.id === appointmentId ? { ...a, status: 'cancelled' } : a))
    );

    // Notify Beautician
    addNotification({
      targetRole: 'beautician',
      targetUserId: apt.beauticianId,
      title: 'Appointment Cancelled',
      message: `Appointment with ${apt.customerName} for ${apt.serviceName} on ${apt.date} was cancelled.`,
      type: 'booking',
    });

    // Notify Manager
    addNotification({
      targetRole: 'manager',
      title: 'Appointment Cancelled',
      message: `Booking for ${apt.serviceName} with ${apt.beauticianName} cancelled. Reason: ${reason || 'Client cancelled'}.`,
      type: 'booking',
    });
  };

  // Billing Flow
  const createBill = (billData: Omit<Bill, 'id' | 'createdAt'>) => {
    const newBill: Bill = {
      ...billData,
      id: `bill-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setBills((prev) => [newBill, ...prev]);
    return newBill;
  };

  const recordPayment = (billId: string, paymentMethod: PaymentMethod) => {
    const targetBill = bills.find((b) => b.id === billId);
    if (!targetBill) return;

    setBills((prev) =>
      prev.map((b) =>
        b.id === billId
          ? {
              ...b,
              status: 'paid',
              paymentMethod,
              paidAt: new Date().toISOString(),
            }
          : b
      )
    );

    // Notify Customer with receipt confirmation
    addNotification({
      targetRole: 'customer',
      targetUserId: targetBill.customerId,
      title: 'Payment Successful! 🧾',
      message: `Payment of ₹${targetBill.grandTotal.toLocaleString('en-IN')} received for Invoice ${targetBill.invoiceNumber}. Your payment receipt is available.`,
      type: 'billing',
    });

    // Notify Receptionist
    addNotification({
      targetRole: 'receptionist',
      title: 'Payment Recorded',
      message: `Invoice ${targetBill.invoiceNumber} paid via ${paymentMethod.toUpperCase()} (₹${targetBill.grandTotal.toLocaleString('en-IN')}).`,
      type: 'billing',
    });
  };

  const activeBillForAppointment = (appointmentId: string) => {
    return bills.find((b) => b.appointmentId === appointmentId);
  };

  // REAL-TIME STAFF ATTENDANCE WITH LIVE SYSTEM TIMESTAMPS
  const checkIn = (userId?: string) => {
    const targetId = userId || currentUser?.id;
    if (!targetId) return { success: false, message: 'No staff user specified.' };

    const user = users.find((u) => u.id === targetId);
    if (!user) return { success: false, message: 'User not found.' };

    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const nowTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Check if on approved leave
    const onLeave = leaves.some(
      (l) => l.employeeId === targetId && l.status === 'approved' && todayStr >= l.fromDate && todayStr <= l.toDate
    );
    if (onLeave) {
      return { success: false, message: 'You have an approved leave for today. Normal check-in is disabled.' };
    }

    // Check if today is weekly off
    const dayName = now.toLocaleDateString('en-US', { weekday: 'long' });
    const isWeeklyOff = user.workingDays && !user.workingDays.includes(dayName);

    // Existing check
    const existing = attendance.find((a) => a.userId === targetId && a.date === todayStr);
    if (existing?.checkOut) {
      return { success: false, message: 'You have already checked out for today. Duplicate check-in is prevented.' };
    }
    if (existing?.checkIn) {
      return { success: false, message: `You already checked in at ${existing.checkIn}.` };
    }

    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      userId: user.id,
      userName: user.name,
      role: user.role,
      date: todayStr,
      checkIn: nowTime,
      status: isWeeklyOff ? 'weekly_off' : 'present',
      isCompleted: false,
    };

    setAttendance((prev) => [newRecord, ...prev.filter((a) => !(a.userId === targetId && a.date === todayStr))]);

    // Send targeted notification to Manager
    addNotification({
      targetRole: 'manager',
      title: 'Staff Checked In',
      message: `${user.name} checked in at ${nowTime}.`,
      type: 'staff',
    });

    return { success: true, message: `Check-in recorded at ${nowTime}.` };
  };

  const checkOut = (userId?: string) => {
    const targetId = userId || currentUser?.id;
    if (!targetId) return { success: false, message: 'No staff user specified.' };

    const user = users.find((u) => u.id === targetId);
    if (!user) return { success: false, message: 'User not found.' };

    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const nowTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const existing = attendance.find((a) => a.userId === targetId && a.date === todayStr);
    if (!existing || !existing.checkIn) {
      return { success: false, message: 'Please check in first before checking out.' };
    }
    if (existing.checkOut) {
      return { success: false, message: `You have already checked out at ${existing.checkOut}.` };
    }

    // Calculate working duration
    // parse checkIn string e.g. "09:17 AM"
    let workingDuration = 'Completed shift';
    try {
      const [time, modifier] = existing.checkIn.split(' ');
      let [hours, minutes] = time.split(':').map(Number);
      if (modifier === 'PM' && hours < 12) hours += 12;
      if (modifier === 'AM' && hours === 12) hours = 0;

      const checkInDate = new Date();
      checkInDate.setHours(hours, minutes, 0, 0);

      const diffMs = now.getTime() - checkInDate.getTime();
      if (diffMs > 0) {
        const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
        const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
        workingDuration = `${diffHrs}h ${diffMins}m`;
      }
    } catch (e) {
      workingDuration = 'Full shift';
    }

    setAttendance((prev) =>
      prev.map((a) =>
        a.userId === targetId && a.date === todayStr
          ? {
              ...a,
              checkOut: nowTime,
              workingDuration,
              isCompleted: true,
            }
          : a
      )
    );

    // Send targeted notification to Manager
    addNotification({
      targetRole: 'manager',
      title: 'Staff Checked Out',
      message: `${user.name} checked out at ${nowTime} (Working Hours: ${workingDuration}).`,
      type: 'staff',
    });

    return { success: true, message: `Check-out recorded at ${nowTime}. Working Duration: ${workingDuration}.`, duration: workingDuration };
  };

  const applyLeave = ({
    employeeId,
    leaveType,
    fromDate,
    toDate,
    reason,
  }: {
    employeeId: string;
    leaveType: LeaveRequest['leaveType'];
    fromDate: string;
    toDate: string;
    reason: string;
  }) => {
    const employee = users.find((u) => u.id === employeeId);
    if (!employee) return { success: false, message: 'Invalid employee.' };

    // Validate: Leave must normally be applied at least ONE DAY BEFORE the requested date
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const leaveStart = new Date(fromDate);
    leaveStart.setHours(0, 0, 0, 0);

    const diffDays = Math.round((leaveStart.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays < 1 && leaveType !== 'Emergency') {
      return {
        success: false,
        message: 'Leave must normally be applied at least 1 day prior to the leave start date.',
      };
    }

    const start = new Date(fromDate);
    const end = new Date(toDate);
    const daysCount = Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1);

    const newLeave: LeaveRequest = {
      id: `lv-${Date.now()}`,
      employeeId: employee.id,
      employeeName: employee.name,
      employeeRole: employee.role,
      leaveType,
      fromDate,
      toDate,
      daysCount,
      reason,
      status: 'pending',
      appliedAt: new Date().toISOString(),
    };

    setLeaves((prev) => [newLeave, ...prev]);

    // Send targeted notification to Manager
    addNotification({
      targetRole: 'manager',
      title: 'Leave Application Received',
      message: `${employee.name} (${employee.specialization || employee.role}) applied for ${leaveType} Leave from ${fromDate} to ${toDate} (${daysCount} days). Reason: ${reason}`,
      type: 'leave',
    });

    return { success: true, message: 'Leave application submitted to Manager for review.' };
  };

  const approveLeave = (leaveId: string, managerNote?: string) => {
    const leave = leaves.find((l) => l.id === leaveId);
    if (!leave) return;

    setLeaves((prev) =>
      prev.map((l) =>
        l.id === leaveId
          ? {
              ...l,
              status: 'approved',
              reviewedAt: new Date().toISOString(),
              reviewedBy: 'Rajesh Kumar (Manager)',
              managerNote: managerNote || 'Approved.',
            }
          : l
      )
    );

    // Update beautician availability if applicable
    setUsers((prev) =>
      prev.map((u) => (u.id === leave.employeeId ? { ...u, isAvailableToday: false } : u))
    );

    // Send targeted notification to Employee
    addNotification({
      targetRole: (leave.employeeRole as any) || 'all',
      targetUserId: leave.employeeId,
      title: 'Leave Request Approved ✅',
      message: `Your ${leave.leaveType} Leave request for ${leave.fromDate} to ${leave.toDate} has been approved by the Manager.`,
      type: 'leave',
    });
  };

  const rejectLeave = (leaveId: string, managerNote?: string) => {
    const leave = leaves.find((l) => l.id === leaveId);
    if (!leave) return;

    setLeaves((prev) =>
      prev.map((l) =>
        l.id === leaveId
          ? {
              ...l,
              status: 'rejected',
              reviewedAt: new Date().toISOString(),
              reviewedBy: 'Rajesh Kumar (Manager)',
              managerNote: managerNote || 'Rejected due to salon operational load.',
            }
          : l
      )
    );

    // Send targeted notification to Employee
    addNotification({
      targetRole: (leave.employeeRole as any) || 'all',
      targetUserId: leave.employeeId,
      title: 'Leave Request Rejected ❌',
      message: `Your ${leave.leaveType} Leave request for ${leave.fromDate} was rejected. Note: ${managerNote || 'High salon customer booking volume.'}`,
      type: 'leave',
    });
  };

  // Feedback Management
  const submitFeedback = ({
    appointmentId,
    rating,
    comment,
    isComplaint,
    complaintText,
  }: {
    appointmentId: string;
    rating: number;
    comment: string;
    isComplaint?: boolean;
    complaintText?: string;
  }) => {
    const apt = appointments.find((a) => a.id === appointmentId);
    if (!apt) return;

    const newFeedback: CustomerFeedback = {
      id: `fb-${Date.now()}`,
      appointmentId,
      customerId: apt.customerId,
      customerName: apt.customerName,
      serviceName: apt.serviceName,
      beauticianId: apt.beauticianId,
      beauticianName: apt.beauticianName,
      rating,
      comment,
      isComplaint: !!isComplaint,
      complaintText: isComplaint ? complaintText : undefined,
      complaintStatus: isComplaint ? 'pending' : undefined,
      date: new Date().toISOString().split('T')[0],
    };

    setFeedbacks((prev) => [newFeedback, ...prev]);

    // Send notification to Manager
    addNotification({
      targetRole: 'manager',
      title: isComplaint ? '⚠️ Customer Complaint Submitted' : 'New Customer Feedback',
      message: `${apt.customerName} left ${rating}★ feedback for ${apt.serviceName} with ${apt.beauticianName}. ${isComplaint ? `Complaint: ${complaintText}` : ''}`,
      type: 'feedback',
    });

    // Notify Beautician
    addNotification({
      targetRole: 'beautician',
      targetUserId: apt.beauticianId,
      title: 'Client Review Received',
      message: `${apt.customerName} rated their ${apt.serviceName} experience ${rating}★.`,
      type: 'feedback',
    });
  };

  const respondToFeedback = (feedbackId: string, response: string) => {
    setFeedbacks((prev) =>
      prev.map((f) => (f.id === feedbackId ? { ...f, managerResponse: response } : f))
    );
  };

  const resolveComplaint = (feedbackId: string) => {
    setFeedbacks((prev) =>
      prev.map((f) => (f.id === feedbackId ? { ...f, complaintStatus: 'resolved' } : f))
    );

    addNotification({
      targetRole: 'manager',
      title: 'Complaint Marked Resolved',
      message: `Customer complaint resolved successfully.`,
      type: 'feedback',
    });
  };

  // Staff Reviews & Recommendations
  const createStaffReview = ({
    employeeId,
    type,
    title,
    reason,
    evidence,
  }: {
    employeeId: string;
    type: StaffReview['type'];
    title: string;
    reason: string;
    evidence?: string;
  }) => {
    const emp = users.find((u) => u.id === employeeId);
    if (!emp) return;

    const isCeoApprovalRequired =
      type === 'salary_increment' || type === 'termination_recommendation';

    const newReview: StaffReview = {
      id: `sr-${Date.now()}`,
      employeeId,
      employeeName: emp.name,
      employeeRole: emp.role,
      type,
      title,
      reason,
      evidence,
      recommendedBy: 'Rajesh Kumar (Manager)',
      recommendedDate: new Date().toISOString().split('T')[0],
      status: isCeoApprovalRequired ? 'pending_ceo' : 'active',
    };

    setStaffReviews((prev) => [newReview, ...prev]);

    if (isCeoApprovalRequired) {
      addNotification({
        targetRole: 'ceo',
        title: 'Executive Review Required',
        message: `Manager Rajesh Kumar submitted a ${type.replace('_', ' ').toUpperCase()} for ${emp.name} for CEO sign-off.`,
        type: 'staff',
      });
    } else {
      addNotification({
        targetRole: emp.role,
        targetUserId: emp.id,
        title: type === 'appreciation' ? '🌟 Recognition Received!' : '⚠️ Manager Notice',
        message: title,
        type: 'staff',
      });
    }
  };

  const ceoApproveReview = (reviewId: string, notes?: string) => {
    const rev = staffReviews.find((r) => r.id === reviewId);
    if (!rev) return;

    setStaffReviews((prev) =>
      prev.map((r) =>
        r.id === reviewId ? { ...r, status: 'ceo_approved', ceoNotes: notes || 'Approved by CEO' } : r
      )
    );

    // Notify Manager
    addNotification({
      targetRole: 'manager',
      title: 'CEO Approved Recommendation',
      message: `CEO Radhika Singhania approved: "${rev.title}" for ${rev.employeeName}.`,
      type: 'staff',
    });

    // Notify Employee
    addNotification({
      targetRole: rev.employeeRole,
      targetUserId: rev.employeeId,
      title: 'Executive Approval Confirmed ✨',
      message: `Your ${rev.type.replace('_', ' ')}: "${rev.title}" was approved by CEO Radhika Singhania.`,
      type: 'staff',
    });
  };

  const ceoRejectReview = (reviewId: string, notes?: string) => {
    const rev = staffReviews.find((r) => r.id === reviewId);
    if (!rev) return;

    setStaffReviews((prev) =>
      prev.map((r) =>
        r.id === reviewId ? { ...r, status: 'ceo_rejected', ceoNotes: notes || 'Declined by CEO' } : r
      )
    );

    // Notify Manager
    addNotification({
      targetRole: 'manager',
      title: 'CEO Rejected Recommendation',
      message: `CEO declined: "${rev.title}" for ${rev.employeeName}. Note: ${notes || 'Needs further evaluation.'}`,
      type: 'staff',
    });
  };

  // Cleaning Tasks
  const updateCleaningTaskStatus = (taskId: string, status: CleaningTask['status']) => {
    setCleaningTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              status,
              completedAt: status === 'completed' ? new Date().toISOString() : t.completedAt,
            }
          : t
      )
    );

    if (status === 'completed') {
      addNotification({
        targetRole: 'manager',
        title: 'Cleaning Task Completed',
        message: `Sunita Devi finished sanitization of assigned area.`,
        type: 'system',
      });
    }
  };

  const verifyCleaningTask = (taskId: string) => {
    setCleaningTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, verifiedByManager: true } : t))
    );
  };

  // Inventory
  const restockInventory = (itemId: string, quantity: number) => {
    setInventory((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          const newQty = item.currentStock + quantity;
          return {
            ...item,
            currentStock: newQty,
            status: newQty > item.minThreshold ? 'in_stock' : 'low_stock',
            lastRestocked: new Date().toISOString().split('T')[0],
          };
        }
        return item;
      })
    );

    addNotification({
      targetRole: 'manager',
      title: 'Inventory Restocked',
      message: `Restocked ${quantity} units into inventory.`,
      type: 'inventory',
    });
  };

  // E-Commerce
  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => {
    const discountedPrice = Math.round(item.product.price * (1 - item.product.discount / 100));
    return sum + discountedPrice * item.quantity;
  }, 0);

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  const placeOrder = (deliveryAddress: string, paymentMethod: PaymentMethod) => {
    if (!currentUser) throw new Error('Must be authenticated to place an order.');

    const orderItems = cart.map((item) => ({
      productId: item.product.id,
      productName: item.product.name,
      price: Math.round(item.product.price * (1 - item.product.discount / 100)),
      quantity: item.quantity,
      image: item.product.image,
    }));

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: `ORD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      customerId: currentUser.id,
      customerName: currentUser.name,
      customerPhone: currentUser.phone,
      deliveryAddress,
      items: orderItems,
      subtotal: cartTotal,
      deliveryFee: cartTotal > 999 ? 0 : 99,
      grandTotal: cartTotal > 999 ? cartTotal : cartTotal + 99,
      paymentMethod,
      status: 'confirmed',
      orderDate: new Date().toISOString(),
      trackingTimeline: [
        {
          status: 'confirmed',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          note: `Order confirmed & paid via ${paymentMethod.toUpperCase()}`,
        },
      ],
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Deduct stock
    setProducts((prev) =>
      prev.map((p) => {
        const ordered = cart.find((i) => i.product.id === p.id);
        if (ordered) {
          return { ...p, stock: Math.max(0, p.stock - ordered.quantity) };
        }
        return p;
      })
    );

    // Notify Customer
    addNotification({
      targetRole: 'customer',
      targetUserId: currentUser.id,
      title: 'Order Confirmed! 🛍️',
      message: `Your cosmetics order ${newOrder.orderNumber} for ₹${newOrder.grandTotal.toLocaleString('en-IN')} has been placed.`,
      type: 'system',
    });

    // Notify Manager
    addNotification({
      targetRole: 'manager',
      title: 'New Retail Order Placed',
      message: `${newOrder.customerName} ordered ${newOrder.items.length} items (Total: ₹${newOrder.grandTotal.toLocaleString('en-IN')}).`,
      type: 'inventory',
    });

    clearCart();
    return newOrder;
  };

  const resetDemoData = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setUsers(INITIAL_USERS);
    setCurrentUser(null);
    setAppointments(INITIAL_APPOINTMENTS);
    setBills(INITIAL_BILLS);
    setAttendance(INITIAL_ATTENDANCE);
    setLeaves(INITIAL_LEAVES);
    setFeedbacks(INITIAL_FEEDBACK);
    setStaffReviews(INITIAL_STAFF_REVIEWS);
    setCleaningTasks(INITIAL_CLEANING_TASKS);
    setProducts(INITIAL_PRODUCTS);
    setInventory(INITIAL_INVENTORY);
    setOrders(INITIAL_ORDERS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setCart([]);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        isAuthenticated: currentUser !== null,
        setCurrentUser,
        login,
        logout,
        users,
        services,
        appointments,
        bills,
        attendance,
        leaves,
        feedbacks,
        staffReviews,
        cleaningTasks,
        products,
        inventory,
        orders,
        notifications,
        cart,
        addNotification,
        markNotificationRead,
        clearAllNotifications,
        unreadCountForCurrentRole,
        createBooking,
        acceptBooking,
        rejectBooking,
        markCustomerArrived,
        startService,
        completeService,
        cancelBooking,
        createBill,
        recordPayment,
        activeBillForAppointment,
        checkIn,
        checkOut,
        applyLeave,
        approveLeave,
        rejectLeave,
        submitFeedback,
        respondToFeedback,
        resolveComplaint,
        createStaffReview,
        ceoApproveReview,
        ceoRejectReview,
        updateCleaningTaskStatus,
        verifyCleaningTask,
        restockInventory,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotal,
        cartCount,
        placeOrder,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
