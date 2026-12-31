import React, { useState } from 'react';
import { CustomerProfileDetailed } from '../../types/customer';
import { AppointmentDetailed } from '../../types/appointment';
import { CustomerProfileView } from '../portal/CustomerProfileView';
import { CustomerAppointmentHistory } from '../portal/CustomerAppointmentHistory';
import { CustomerConsultationCard } from '../portal/CustomerConsultationCard';
import { CustomerLoyaltyWallet } from '../portal/CustomerLoyaltyWallet';
import { ServiceCatalogView } from '../services/ServiceCatalogView';
import { ServiceDetailModal } from '../services/ServiceDetailModal';
import { ProductCatalogView } from '../shop/ProductCatalogView';
import { ProductDetailModal } from '../shop/ProductDetailModal';
import { CartDrawer, CartItemDetailed } from '../shop/CartDrawer';
import { CheckoutModal } from '../shop/CheckoutModal';
import { BookingWizard } from '../booking/BookingWizard';
import { MembershipPlansModal } from '../offers/MembershipPlansModal';
import { GiftCardPurchaseModal } from '../offers/GiftCardPurchaseModal';
import { AppointmentRescheduleModal } from '../appointments/AppointmentRescheduleModal';
import { AppointmentCancelModal } from '../appointments/AppointmentCancelModal';
import { CustomerFeedbackFormModal } from '../feedback/CustomerFeedbackFormModal';
import { LoyaltyConciergeSuite } from '../loyalty/LoyaltyConciergeSuite';
import { BridalAtelierSuite } from '../bridal/BridalAtelierSuite';
import { SpaSanctuarySuite } from '../spa/SpaSanctuarySuite';
import { OlfactoryAtelierSuite } from '../perfumery/OlfactoryAtelierSuite';
import { SanctuaryPantrySuite } from '../pantry/SanctuaryPantrySuite';
import { DigitalMembershipPassSuite } from '../wallet/DigitalMembershipPassSuite';
import { AiConciergeAssistantSuite } from '../assistant/AiConciergeAssistantSuite';
import { BridalTrousseauStudioSuite } from '../trousseau/BridalTrousseauStudioSuite';
import { MASTER_CUSTOMER_PROFILES } from '../../data/customerProfilesData';
import { MASTER_APPOINTMENTS_DATA } from '../../data/appointmentsData';
import { LUXURY_SALON_SERVICES } from '../../data/servicesData';
import { EXPANDED_RETAIL_PRODUCTS, RetailProductDetailed } from '../../data/productsData';
import { LUXURY_BRANCHES } from '../../data/branchesData';
import { MASTER_STAFF_MEMBERS } from '../../data/staffData';
import { PROMOTIONAL_COUPONS_DATA } from '../../data/couponsData';
import { Tabs } from '../ui/Tabs';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  User,
  Calendar,
  Sparkles,
  ShoppingBag,
  Crown,
  Gift,
  Heart,
  FileText,
  Flower2,
  Coffee,
  Smartphone,
  Bot,
  Shirt,
} from 'lucide-react';

export const CustomerPortalSuite: React.FC = () => {
  const [customer, setCustomer] = useState<CustomerProfileDetailed>(MASTER_CUSTOMER_PROFILES[0]);
  const [appointments, setAppointments] = useState<AppointmentDetailed[]>(MASTER_APPOINTMENTS_DATA);
  const [activeTab, setActiveTab] = useState<
    | 'profile'
    | 'bookings'
    | 'treatments'
    | 'boutique'
    | 'membership'
    | 'pass'
    | 'bridal'
    | 'trousseau'
    | 'spa'
    | 'perfumery'
    | 'pantry'
    | 'ai'
    | 'wallet'
    | 'diagnostics'
  >('bookings');

  // Modals & Drawers state
  const [selectedService, setSelectedService] = useState<any | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<RetailProductDetailed | null>(null);
  const [cartItems, setCartItems] = useState<CartItemDetailed[]>([
    { product: EXPANDED_RETAIL_PRODUCTS[0], quantity: 1 },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isBookingWizardOpen, setIsBookingWizardOpen] = useState(false);
  const [isMembershipModalOpen, setIsMembershipModalOpen] = useState(false);
  const [isGiftCardModalOpen, setIsGiftCardModalOpen] = useState(false);
  const [rescheduleApt, setRescheduleApt] = useState<AppointmentDetailed | null>(null);
  const [cancelApt, setCancelApt] = useState<AppointmentDetailed | null>(null);
  const [reviewApt, setReviewApt] = useState<AppointmentDetailed | null>(null);

  // Cart operations
  const handleAddToCart = (product: RetailProductDetailed) => {
    const existing = cartItems.find((ci) => ci.product.id === product.id);
    if (existing) {
      setCartItems(
        cartItems.map((ci) =>
          ci.product.id === product.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        )
      );
    } else {
      setCartItems([...cartItems, { product, quantity: 1 }]);
    }
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(productId);
    } else {
      setCartItems(
        cartItems.map((ci) =>
          ci.product.id === productId ? { ...ci, quantity: newQty } : ci
        )
      );
    }
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems(cartItems.filter((ci) => ci.product.id !== productId));
  };

  const tabs = [
    { id: 'bookings' as const, label: 'My Appointments', icon: <Calendar className="w-3.5 h-3.5" /> },
    { id: 'treatments' as const, label: 'Rituals & Treatments', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'boutique' as const, label: `Boutique (${cartItems.length})`, icon: <ShoppingBag className="w-3.5 h-3.5" /> },
    { id: 'membership' as const, label: 'VIP Bespoke Circle', icon: <Crown className="w-3.5 h-3.5" /> },
    { id: 'pass' as const, label: 'Metallic NFC Pass', icon: <Smartphone className="w-3.5 h-3.5" /> },
    { id: 'bridal' as const, label: 'Haute Bridal Concierge', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'trousseau' as const, label: 'Bridal Monogram & Trousseau', icon: <Shirt className="w-3.5 h-3.5" /> },
    { id: 'spa' as const, label: 'Ayurvedic Spa & Hydrotherapy', icon: <Flower2 className="w-3.5 h-3.5" /> },
    { id: 'perfumery' as const, label: 'Bespoke Olfactory Parfumerie', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'pantry' as const, label: 'Sanctuary Barista Bar', icon: <Coffee className="w-3.5 h-3.5" /> },
    { id: 'ai' as const, label: 'AI Style & Ritual Concierge', icon: <Bot className="w-3.5 h-3.5" /> },
    { id: 'wallet' as const, label: 'Rewards & Vouchers', icon: <Gift className="w-3.5 h-3.5" /> },
    { id: 'diagnostics' as const, label: 'My Dermal Charts', icon: <FileText className="w-3.5 h-3.5" /> },
    { id: 'profile' as const, label: 'Profile Details', icon: <User className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="space-y-6 text-xs animate-fadeIn">
      {/* Header Profile Overview */}
      <CustomerProfileView
        customer={customer}
        onBookAppointmentClick={() => setIsBookingWizardOpen(true)}
        onViewVouchersClick={() => setActiveTab('wallet')}
      />

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab 1: Bookings History */}
      {activeTab === 'bookings' && (
        <CustomerAppointmentHistory
          appointments={appointments}
          onSelectAppointment={() => {}}
          onRescheduleClick={(apt) => setRescheduleApt(apt)}
          onCancelClick={(apt) => setCancelApt(apt)}
          onLeaveReviewClick={(apt) => setReviewApt(apt)}
          onRebookClick={() => setIsBookingWizardOpen(true)}
        />
      )}

      {/* Tab 2: Treatment Menu */}
      {activeTab === 'treatments' && (
        <ServiceCatalogView
          services={LUXURY_SALON_SERVICES}
          onSelectService={(s) => setSelectedService(s)}
          onBookService={() => setIsBookingWizardOpen(true)}
        />
      )}

      {/* Tab 3: Boutique Shopping */}
      {activeTab === 'boutique' && (
        <ProductCatalogView
          products={EXPANDED_RETAIL_PRODUCTS}
          onSelectProduct={(p) => setSelectedProduct(p)}
          onAddToCart={handleAddToCart}
          cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          onOpenCart={() => setIsCartOpen(true)}
        />
      )}

      {/* Tab 4: VIP Bespoke Circle & Loyalty */}
      {activeTab === 'membership' && <LoyaltyConciergeSuite />}

      {/* Tab 4.2: Metallic NFC Wallet Pass */}
      {activeTab === 'pass' && <DigitalMembershipPassSuite />}

      {/* Tab 4.5: Haute Bridal Atelier */}
      {activeTab === 'bridal' && <BridalAtelierSuite />}

      {/* Tab 4.55: Bridal Trousseau & Monograms */}
      {activeTab === 'trousseau' && <BridalTrousseauStudioSuite />}

      {/* Tab 4.6: Ayurvedic Spa Sanctuary */}
      {activeTab === 'spa' && <SpaSanctuarySuite />}

      {/* Tab 4.7: Bespoke Olfactory Parfumerie */}
      {activeTab === 'perfumery' && <OlfactoryAtelierSuite />}

      {/* Tab 4.8: Sanctuary Barista Bar */}
      {activeTab === 'pantry' && <SanctuaryPantrySuite />}

      {/* Tab 4.9: AI Style & Ritual Concierge */}
      {activeTab === 'ai' && <AiConciergeAssistantSuite />}

      {/* Tab 5: Rewards Wallet */}
      {activeTab === 'wallet' && (
        <CustomerLoyaltyWallet
          customer={customer}
          onExplorePlansClick={() => setIsMembershipModalOpen(true)}
          onRedeemGiftCardClick={() => setIsGiftCardModalOpen(true)}
        />
      )}

      {/* Tab 6: Diagnostics */}
      {activeTab === 'diagnostics' && (
        <CustomerConsultationCard customer={customer} />
      )}

      {/* Tab 7: Profile */}
      {activeTab === 'profile' && (
        <div className="p-6 rounded-2xl bg-white border border-[#E8DFC8] space-y-3">
          <h3 className="font-serif font-bold text-base text-stone-900">Contact & Sanctuary Preferences</h3>
          <p className="text-stone-600 text-xs">
            Phone: {customer.phone} • Email: {customer.email} • Address: {customer.address}
          </p>
        </div>
      )}

      {/* Modals & Drawers */}
      {selectedService && (
        <ServiceDetailModal
          isOpen={!!selectedService}
          onClose={() => setSelectedService(null)}
          service={selectedService}
          onBookNow={() => {
            setSelectedService(null);
            setIsBookingWizardOpen(true);
          }}
        />
      )}

      {selectedProduct && (
        <ProductDetailModal
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          product={selectedProduct}
          onAddToCart={handleAddToCart}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        initialCustomerName={customer.name}
        initialCustomerPhone={customer.phone}
        onOrderCompleted={(orderId) => {
          setCartItems([]);
          alert(`Order #${orderId} confirmed! Same-day delivery dispatched.`);
        }}
      />

      {isBookingWizardOpen && (
        <BookingWizard
          isOpen={isBookingWizardOpen}
          onClose={() => setIsBookingWizardOpen(false)}
          branches={LUXURY_BRANCHES}
          services={LUXURY_SALON_SERVICES}
          specialists={MASTER_STAFF_MEMBERS}
          registeredCustomers={[customer]}
          availableCoupons={PROMOTIONAL_COUPONS_DATA}
          existingAppointments={appointments}
          approvedLeaves={[]}
          onBookingConfirmed={(newApt) => {
            setAppointments([newApt, ...appointments]);
            alert('Your luxury sanctuary appointment has been confirmed!');
          }}
        />
      )}

      {isMembershipModalOpen && (
        <MembershipPlansModal
          isOpen={isMembershipModalOpen}
          onClose={() => setIsMembershipModalOpen(false)}
          onSelectPlan={(plan) => {
            alert(`Selected ${plan.tierName}! Concierge will activate your VIP tier.`);
          }}
        />
      )}

      {isGiftCardModalOpen && (
        <GiftCardPurchaseModal
          isOpen={isGiftCardModalOpen}
          onClose={() => setIsGiftCardModalOpen(false)}
          onPurchase={(gc) => {
            alert('Digital gift card issued and added to your wallet!');
          }}
        />
      )}

      {rescheduleApt && (
        <AppointmentRescheduleModal
          isOpen={!!rescheduleApt}
          onClose={() => setRescheduleApt(null)}
          appointment={rescheduleApt}
          specialist={MASTER_STAFF_MEMBERS[1]}
          existingAppointments={appointments}
          approvedLeaves={[]}
          onConfirmReschedule={(aptId, newDate, newSlot, newEndTime) => {
            setAppointments(
              appointments.map((a) =>
                a.id === aptId
                  ? { ...a, appointmentDate: newDate, overallStartTime: newSlot, overallEndTime: newEndTime, status: 'rescheduled' }
                  : a
              )
            );
            alert('Your appointment has been successfully rescheduled!');
          }}
        />
      )}

      {cancelApt && (
        <AppointmentCancelModal
          isOpen={!!cancelApt}
          onClose={() => setCancelApt(null)}
          appointment={cancelApt}
          onConfirmCancel={(aptId, cat, reason) => {
            setAppointments(
              appointments.map((a) =>
                a.id === aptId ? { ...a, status: 'cancelled_by_customer' } : a
              )
            );
            alert('Your booking cancellation has been processed.');
          }}
        />
      )}

      {reviewApt && (
        <CustomerFeedbackFormModal
          isOpen={!!reviewApt}
          onClose={() => setReviewApt(null)}
          serviceName={reviewApt.serviceItems?.[0]?.serviceName}
          specialistName={reviewApt.primarySpecialistName}
          customerName={customer.name}
          onSubmitFeedback={(rev) => {
            alert('Thank you for sharing your salon review with our concierge desk!');
          }}
        />
      )}
    </div>
  );
};
