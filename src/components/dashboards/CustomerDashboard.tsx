import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Appointment, Bill, ServiceCategory } from '../../types';
import {
  User,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  ShoppingBag,
  Star,
  Sparkles,
  MapPin,
  Phone,
  Mail,
  Heart,
  ChevronRight,
  Printer,
  PackageCheck
} from 'lucide-react';

import { CustomerPortalSuite } from './CustomerPortalSuite';

interface CustomerDashboardProps {
  onOpenBooking: (serviceId?: string) => void;
  onOpenShop: () => void;
  onOpenReceipt: (bill: Bill) => void;
  onOpenFeedback: (apt: Appointment) => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  onOpenBooking,
  onOpenShop,
  onOpenReceipt,
  onOpenFeedback,
}) => {
  const { currentUser, appointments, bills, orders, services, cancelBooking, feedbacks } = useApp();

  if (!currentUser) return null;

  const [activeTab, setActiveTab] = useState<'appointments' | 'services' | 'orders' | 'invoices' | 'profile' | 'luxury_portal'>('luxury_portal');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'all'>('all');

  // Customer specific appointments
  const myAppointments = appointments.filter(
    (a) => a.customerId === currentUser.id || a.customerPhone === currentUser.phone
  );

  // Customer specific bills
  const myBills = bills.filter(
    (b) => b.customerId === currentUser.id || b.customerPhone === currentUser.phone
  );

  // Customer specific orders
  const myOrders = orders.filter((o) => o.customerId === currentUser.id);

  const getStatusBadge = (status: Appointment['status']) => {
    switch (status) {
      case 'pending':
        return <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">Pending Beautician Review</span>;
      case 'accepted':
        return <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">Accepted & Confirmed</span>;
      case 'customer_arrived':
        return <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800">Checked In at Reception</span>;
      case 'in_progress':
        return <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500 text-white animate-pulse">Service In Progress</span>;
      case 'completed':
        return <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">Completed</span>;
      case 'cancelled':
        return <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800">Cancelled</span>;
      case 'rejected':
        return <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-stone-200 text-stone-700">Declined by Specialist</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-stone-100 text-stone-700">{status}</span>;
    }
  };

  const filteredServices = services.filter(
    (s) => selectedCategory === 'all' || s.category === selectedCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Profile Greeting */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFC8] shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-20 h-20 rounded-2xl object-cover border-2 border-[#D4AF37] shadow-md"
          />
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#8C2D4A]/10 text-[#8C2D4A] text-[11px] font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3 h-3" /> Aura Elite Patron
            </div>
            <h2 className="font-serif text-2xl font-bold text-stone-900">
              Welcome back, {currentUser.name}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 mt-1">
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" /> {currentUser.phone}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-[#D4AF37]" /> {currentUser.email}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => onOpenBooking()}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all"
          >
            <Calendar className="w-4 h-4" /> Book New Service
          </button>
          <button
            onClick={onOpenShop}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#FAF7F2] hover:bg-white text-stone-800 border border-[#E8DFC8] text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
          >
            <ShoppingBag className="w-4 h-4 text-[#8C2D4A]" /> Boutique Store
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 mb-6 overflow-x-auto">
        {[
          { id: 'luxury_portal', label: 'Luxury Sanctuary Self-Service Portal', icon: Sparkles },
          { id: 'appointments', label: `My Appointments (${myAppointments.length})`, icon: Calendar },
          { id: 'services', label: 'Browse All Services & Pricing', icon: Sparkles },
          { id: 'orders', label: `E-Commerce Orders (${myOrders.length})`, icon: ShoppingBag },
          { id: 'invoices', label: `Bills & Receipts (${myBills.length})`, icon: FileText },
          { id: 'profile', label: 'Skin & Beauty Profile', icon: User },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-[#8C2D4A] text-white shadow-sm'
                  : 'bg-white text-stone-600 hover:bg-[#FAF7F2] border border-[#E8DFC8]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 0: LUXURY SELF-SERVICE PORTAL */}
      {activeTab === 'luxury_portal' && <CustomerPortalSuite />}

      {/* TAB 1: MY APPOINTMENTS */}
      {activeTab === 'appointments' && (
        <div className="space-y-4">
          {myAppointments.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-2xl border border-[#E8DFC8]">
              <Calendar className="w-12 h-12 text-stone-300 mx-auto mb-3" />
              <h4 className="font-serif text-lg font-bold text-stone-800">No appointments scheduled</h4>
              <p className="text-xs text-stone-500 mb-5">
                Experience our signature laser, hair styling, facials, or waxing services.
              </p>
              <button
                onClick={() => onOpenBooking()}
                className="px-5 py-2.5 bg-[#8C2D4A] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm"
              >
                Book Your First Appointment
              </button>
            </div>
          ) : (
            myAppointments.map((apt) => {
              const matchingBill = bills.find((b) => b.appointmentId === apt.id);
              const alreadyReviewed = feedbacks.some((f) => f.appointmentId === apt.id);

              return (
                <div
                  key={apt.id}
                  className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {getStatusBadge(apt.status)}
                      <span className="text-xs text-stone-400 font-mono">#{apt.id}</span>
                    </div>

                    <h4 className="font-serif text-lg font-bold text-stone-900 mb-1">
                      {apt.serviceName}
                    </h4>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-stone-600 mt-3">
                      <div>
                        <span className="text-stone-400 font-medium">Assigned Specialist:</span>
                        <p className="font-semibold text-stone-800">{apt.beauticianName}</p>
                      </div>
                      <div>
                        <span className="text-stone-400 font-medium">Schedule:</span>
                        <p className="font-semibold text-stone-800">
                          {apt.date} at {apt.timeSlot}
                        </p>
                      </div>
                      <div>
                        <span className="text-stone-400 font-medium">Fee:</span>
                        <p className="font-semibold text-[#8C2D4A]">
                          ₹{apt.servicePrice.toLocaleString('en-IN')} ({apt.serviceDuration} mins)
                        </p>
                      </div>
                    </div>

                    {apt.specialRequest && (
                      <div className="mt-3 p-2.5 rounded-lg bg-[#FAF7F2] text-xs text-stone-600 border border-[#E8DFC8]">
                        <span className="font-semibold text-stone-700">Special Request: </span>
                        {apt.specialRequest}
                      </div>
                    )}

                    {apt.rejectionReason && (
                      <div className="mt-3 p-2.5 rounded-lg bg-rose-50 text-xs text-rose-800 border border-rose-200">
                        <span className="font-semibold">Declined Reason: </span>
                        {apt.rejectionReason}
                      </div>
                    )}
                  </div>

                  {/* Actions depending on appointment status */}
                  <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0 justify-center">
                    {apt.status === 'completed' && (
                      <>
                        {!alreadyReviewed && (
                          <button
                            onClick={() => onOpenFeedback(apt)}
                            className="flex items-center justify-center gap-1.5 px-4 py-2 bg-[#D4AF37] hover:bg-[#B38F26] text-stone-900 font-bold text-xs rounded-xl shadow-xs transition-all"
                          >
                            <Star className="w-3.5 h-3.5 fill-stone-900" />
                            Leave Feedback
                          </button>
                        )}
                        {matchingBill && (
                          <button
                            onClick={() => onOpenReceipt(matchingBill)}
                            className="flex items-center justify-center gap-1.5 px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white font-semibold text-xs rounded-xl transition-colors shadow-xs"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            View / Print Receipt
                          </button>
                        )}
                      </>
                    )}

                    {(apt.status === 'pending' || apt.status === 'accepted') && (
                      <button
                        onClick={() => cancelBooking(apt.id, 'Client requested cancellation')}
                        className="px-4 py-2 border border-rose-200 text-rose-700 hover:bg-rose-50 font-semibold text-xs rounded-xl transition-colors"
                      >
                        Cancel Appointment
                      </button>
                    )}

                    {apt.status === 'in_progress' && (
                      <div className="text-center p-2 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
                        Service currently in progress with {apt.beauticianName}.
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* TAB 2: BROWSE ALL SERVICES */}
      {activeTab === 'services' && (
        <div>
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6">
            {[
              { id: 'all', label: 'All Services' },
              { id: 'laser', label: 'Laser Treatment' },
              { id: 'waxing', label: 'Waxing' },
              { id: 'threading', label: 'Threading' },
              { id: 'haircuts', label: 'Haircuts' },
              { id: 'hair_services', label: 'Hair Spa & Care' },
              { id: 'facial', label: 'Facials' },
              { id: 'manicure_pedicure', label: 'Mani & Pedi' },
              { id: 'makeup_bridal', label: 'Bridal & Makeup' },
            ].map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id as any)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === c.id
                    ? 'bg-[#8C2D4A] text-white shadow-sm'
                    : 'bg-white text-stone-700 hover:bg-[#FAF7F2] border border-[#E8DFC8]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((srv) => (
              <div
                key={srv.id}
                className="bg-white rounded-2xl border border-[#E8DFC8] overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                  <img src={srv.image} alt={srv.name} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-0.5 rounded-full text-xs font-bold text-[#8C2D4A]">
                    ₹{srv.price.toLocaleString('en-IN')}
                  </div>
                  {srv.bodyAreaOrType && (
                    <div className="absolute bottom-3 left-3 bg-[#1E1917]/80 text-white text-[10px] px-2 py-0.5 rounded">
                      Area: {srv.bodyAreaOrType}
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif font-bold text-base text-stone-900 mb-1">
                      {srv.name}
                    </h4>
                    <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed mb-3">
                      {srv.description}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-stone-500 mb-4">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#D4AF37]" /> {srv.durationMinutes} mins
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {srv.rating}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onOpenBooking(srv.id)}
                    className="w-full py-2.5 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-xs"
                  >
                    Book This Service
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: E-COMMERCE ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {myOrders.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-2xl border border-[#E8DFC8]">
              <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto mb-3" />
              <h4 className="font-serif text-lg font-bold text-stone-800">No orders placed yet</h4>
              <p className="text-xs text-stone-500 mb-5">
                Explore our curated cosmetics, luxury hair serums, and Ayurvedic skincare.
              </p>
              <button
                onClick={onOpenShop}
                className="px-5 py-2.5 bg-[#8C2D4A] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm"
              >
                Explore Boutique Store
              </button>
            </div>
          ) : (
            myOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#F3EDE2] gap-2">
                  <div>
                    <span className="text-xs font-bold text-[#8C2D4A]">{order.orderNumber}</span>
                    <span className="text-xs text-stone-400 ml-2">
                      Placed on {new Date(order.orderDate).toLocaleDateString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
                      Status:
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 uppercase">
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Items */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-2 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8]">
                      <img
                        src={item.image}
                        alt={item.productName}
                        className="w-12 h-12 rounded-lg object-cover bg-stone-100"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-stone-900 truncate">{item.productName}</p>
                        <p className="text-[11px] text-stone-500">
                          ₹{item.price.toLocaleString('en-IN')} × {item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tracking Timeline */}
                <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#E8DFC8]">
                  <h5 className="font-serif font-bold text-xs text-stone-900 uppercase tracking-wider mb-3">
                    Order Tracking Journey
                  </h5>
                  <div className="space-y-3">
                    {order.trackingTimeline.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-600 mt-1 shrink-0" />
                        <div>
                          <p className="font-semibold text-stone-800 uppercase tracking-wider text-[11px]">
                            {step.status} - <span className="text-stone-500 font-normal">{step.timestamp}</span>
                          </p>
                          <p className="text-stone-600 text-[11px]">{step.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 text-xs">
                  <span className="text-stone-500">
                    Delivery Address: <span className="text-stone-800 font-medium">{order.deliveryAddress}</span>
                  </span>
                  <span className="font-bold text-sm text-[#8C2D4A]">
                    Total: ₹{order.grandTotal.toLocaleString('en-IN')} ({order.paymentMethod.toUpperCase()})
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 4: INVOICES & RECEIPTS */}
      {activeTab === 'invoices' && (
        <div className="space-y-4">
          {myBills.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-2xl border border-[#E8DFC8]">
              <FileText className="w-12 h-12 text-stone-300 mx-auto mb-3" />
              <h4 className="font-serif text-lg font-bold text-stone-800">No invoices issued yet</h4>
              <p className="text-xs text-stone-500">
                Invoices and digital tax receipts will appear here after salon sessions.
              </p>
            </div>
          ) : (
            myBills.map((bill) => (
              <div
                key={bill.id}
                className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-sm text-[#8C2D4A]">{bill.invoiceNumber}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        bill.status === 'paid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {bill.status}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500">
                    Issued on {new Date(bill.createdAt).toLocaleDateString('en-IN')}
                  </p>
                  <div className="mt-2 text-xs text-stone-700">
                    {bill.items.map((i) => i.name).join(', ')}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-base font-bold text-stone-900">
                      ₹{bill.grandTotal.toLocaleString('en-IN')}
                    </div>
                    <div className="text-[10px] text-stone-400">Incl. 18% GST</div>
                  </div>
                  <button
                    onClick={() => onOpenReceipt(bill)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Receipt
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 5: PROFILE & PREFERENCES */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-4">
            <h4 className="font-serif font-bold text-base text-stone-900">
              Personal Information
            </h4>
            <div className="space-y-3 text-xs">
              <div>
                <span className="text-stone-400 font-medium">Full Name:</span>
                <p className="font-semibold text-stone-800">{currentUser.name}</p>
              </div>
              <div>
                <span className="text-stone-400 font-medium">Phone Number:</span>
                <p className="font-semibold text-stone-800">{currentUser.phone}</p>
              </div>
              <div>
                <span className="text-stone-400 font-medium">Email:</span>
                <p className="font-semibold text-stone-800">{currentUser.email}</p>
              </div>
              <div>
                <span className="text-stone-400 font-medium">Date of Birth:</span>
                <p className="font-semibold text-stone-800">{currentUser.dob || '14 August 1995'}</p>
              </div>
              <div>
                <span className="text-stone-400 font-medium">Gender:</span>
                <p className="font-semibold text-stone-800">{currentUser.gender || 'Female'}</p>
              </div>
              <div>
                <span className="text-stone-400 font-medium">Primary Address:</span>
                <p className="font-semibold text-stone-800">{currentUser.address}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-4">
            <h4 className="font-serif font-bold text-base text-stone-900">
              Skin & Hair Preferences
            </h4>
            <div className="space-y-2">
              {currentUser.preferences?.map((pref, i) => (
                <div
                  key={i}
                  className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFC8] text-xs text-stone-700 flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#8C2D4A] shrink-0" />
                  <span>{pref}</span>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-[#F3EDE2] text-[11px] text-stone-500">
              These clinical notes are shared securely with assigned specialists before every session to ensure safe, customized formulations.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
