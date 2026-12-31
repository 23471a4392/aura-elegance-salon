import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { LandingPage } from './components/landing/LandingPage';
import { CustomerDashboard } from './components/dashboards/CustomerDashboard';
import { BeauticianDashboard } from './components/dashboards/BeauticianDashboard';
import { ReceptionistDashboard } from './components/dashboards/ReceptionistDashboard';
import { ManagerDashboard } from './components/dashboards/ManagerDashboard';
import { CeoDashboard } from './components/dashboards/CeoDashboard';
import { CleaningStaffDashboard } from './components/dashboards/CleaningStaffDashboard';
import { BookingWizardModal } from './components/booking/BookingWizardModal';
import { ProductShopModal } from './components/shop/ProductShopModal';
import { CartDrawer } from './components/shop/CartDrawer';
import { NotificationDrawer } from './components/common/NotificationDrawer';
import { AuthModal } from './components/auth/AuthModal';
import { ReceiptModal } from './components/common/ReceiptModal';
import { FeedbackModal } from './components/feedback/FeedbackModal';
import { Bill, Appointment, User } from './types';

const MainApp: React.FC = () => {
  const { currentUser, isAuthenticated } = useApp();

  const [activeView, setActiveView] = useState<'landing' | 'dashboard' | 'services' | 'shop'>('landing');

  // Modal controls
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | undefined>(undefined);
  const [shopModalOpen, setShopModalOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authGateMessage, setAuthGateMessage] = useState<string | null>(null);
  const [intendedActionAfterLogin, setIntendedActionAfterLogin] = useState<(() => void) | null>(null);

  const [receiptBill, setReceiptBill] = useState<Bill | null>(null);
  const [feedbackApt, setFeedbackApt] = useState<Appointment | null>(null);

  // Protected View Guard: if unauthenticated user tries to view dashboard, bounce to landing
  useEffect(() => {
    if (activeView === 'dashboard' && !isAuthenticated) {
      setActiveView('landing');
      handleRequireLogin('Please sign in to access your role dashboard.');
    }
  }, [activeView, isAuthenticated]);

  const handleRequireLogin = (message: string, action?: () => void) => {
    setAuthGateMessage(message);
    if (action) {
      setIntendedActionAfterLogin(() => action);
    } else {
      setIntendedActionAfterLogin(null);
    }
    setAuthModalOpen(true);
  };

  const handleOpenBooking = (serviceId?: string) => {
    if (!currentUser) {
      handleRequireLogin('Please login to book an appointment.', () => {
        setPreselectedServiceId(serviceId);
        setBookingModalOpen(true);
      });
      return;
    }
    setPreselectedServiceId(serviceId);
    setBookingModalOpen(true);
  };

  const handleAuthSuccess = (user: User) => {
    setAuthModalOpen(false);
    setAuthGateMessage(null);
    if (intendedActionAfterLogin) {
      const action = intendedActionAfterLogin;
      setIntendedActionAfterLogin(null);
      action();
    } else {
      // Role-Based Redirection (Requirement 5)
      setActiveView('dashboard');
    }
  };

  const renderDashboard = () => {
    if (!currentUser) return null;

    // Strict Role-Level Protection (Requirement 7)
    switch (currentUser.role) {
      case 'customer':
        return (
          <CustomerDashboard
            onOpenBooking={handleOpenBooking}
            onOpenShop={() => setShopModalOpen(true)}
            onOpenReceipt={(bill) => setReceiptBill(bill)}
            onOpenFeedback={(apt) => setFeedbackApt(apt)}
          />
        );
      case 'beautician':
        return <BeauticianDashboard />;
      case 'receptionist':
        return (
          <ReceptionistDashboard
            onOpenReceipt={(bill) => setReceiptBill(bill)}
            onOpenBookingModal={() => handleOpenBooking()}
          />
        );
      case 'manager':
        return <ManagerDashboard />;
      case 'ceo':
        return <CeoDashboard />;
      case 'cleaning':
        return <CleaningStaffDashboard />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E1917]">
      {/* Luxury Navbar without any role switcher */}
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        onOpenBooking={handleOpenBooking}
        onOpenShop={() => setShopModalOpen(true)}
        onOpenCart={() => setCartDrawerOpen(true)}
        onOpenNotifications={() => setNotificationsOpen(true)}
        onOpenAuth={() => {
          setAuthGateMessage(null);
          setIntendedActionAfterLogin(null);
          setAuthModalOpen(true);
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeView === 'landing' && (
          <LandingPage
            onOpenBooking={handleOpenBooking}
            onOpenShop={() => setShopModalOpen(true)}
            onOpenAuth={(msg, action) => handleRequireLogin(msg || 'Please sign in to continue.', action)}
            onOpenDashboard={() => setActiveView('dashboard')}
          />
        )}

        {activeView === 'services' && (
          <div className="py-8">
            <LandingPage
              onOpenBooking={handleOpenBooking}
              onOpenShop={() => setShopModalOpen(true)}
              onOpenAuth={(msg, action) => handleRequireLogin(msg || 'Please sign in to continue.', action)}
              onOpenDashboard={() => setActiveView('dashboard')}
            />
          </div>
        )}

        {activeView === 'dashboard' && renderDashboard()}
      </main>

      {/* Luxury Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onOpenShop={() => setShopModalOpen(true)}
      />

      {/* Interactive Global Modals & Drawers */}
      <BookingWizardModal
        isOpen={bookingModalOpen}
        onClose={() => {
          setBookingModalOpen(false);
          setPreselectedServiceId(undefined);
        }}
        preselectedServiceId={preselectedServiceId}
      />

      <ProductShopModal
        isOpen={shopModalOpen}
        onClose={() => setShopModalOpen(false)}
        onOpenCart={() => {
          setShopModalOpen(false);
          setCartDrawerOpen(true);
        }}
        onRequireLogin={(msg?: string) => handleRequireLogin(msg || 'Please sign in to access boutique shopping.')}
      />

      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        onRequireLogin={(msg?: string) => handleRequireLogin(msg || 'Please sign in to checkout your cart.')}
      />

      <NotificationDrawer
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => {
          setAuthModalOpen(false);
          setAuthGateMessage(null);
          setIntendedActionAfterLogin(null);
        }}
        onSuccess={handleAuthSuccess}
        gateMessage={authGateMessage}
      />

      <ReceiptModal
        bill={receiptBill}
        onClose={() => setReceiptBill(null)}
      />

      <FeedbackModal
        appointment={feedbackApt}
        onClose={() => setFeedbackApt(null)}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
};

export default App;
