import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  Sparkles,
  Bell,
  ShoppingBag,
  UserCheck,
  Calendar,
  Menu,
  X,
  ChevronDown,
  LogIn,
  LogOut,
  User
} from 'lucide-react';

interface NavbarProps {
  activeView: 'landing' | 'dashboard' | 'services' | 'shop';
  setActiveView: (view: 'landing' | 'dashboard' | 'services' | 'shop') => void;
  onOpenBooking: (serviceId?: string) => void;
  onOpenShop: () => void;
  onOpenCart: () => void;
  onOpenNotifications: () => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  setActiveView,
  onOpenBooking,
  onOpenShop,
  onOpenCart,
  onOpenNotifications,
  onOpenAuth,
}) => {
  const {
    currentUser,
    isAuthenticated,
    logout,
    cartCount,
    unreadCountForCurrentRole,
  } = useApp();

  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getRoleBadge = (role?: UserRole, spec?: string) => {
    switch (role) {
      case 'customer':
        return { label: 'Customer', color: 'bg-stone-100 text-stone-800' };
      case 'beautician':
        return { label: spec || 'Specialist', color: 'bg-rose-100 text-[#8C2D4A]' };
      case 'receptionist':
        return { label: 'Front Desk', color: 'bg-amber-100 text-amber-800' };
      case 'manager':
        return { label: 'Salon Manager', color: 'bg-purple-100 text-purple-900' };
      case 'ceo':
        return { label: 'CEO / Owner', color: 'bg-amber-500 text-stone-900 font-bold' };
      case 'cleaning':
        return { label: 'Hygiene Staff', color: 'bg-emerald-100 text-emerald-800' };
      default:
        return { label: 'Guest', color: 'bg-stone-100 text-stone-800' };
    }
  };

  const currentBadge = getRoleBadge(currentUser?.role, currentUser?.specialization);

  const handleLogout = () => {
    logout();
    setRoleDropdownOpen(false);
    setActiveView('landing');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E8DFC8] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <div
            onClick={() => setActiveView('landing')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-full bg-[#8C2D4A] flex items-center justify-center text-[#D4AF37] shadow-md group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif font-bold text-2xl tracking-tight text-[#1E1917]">
                Aura Elegance
              </span>
              <p className="text-[10px] uppercase tracking-widest text-[#8C2D4A] font-bold">
                Luxury Parlour • Spa • Wellness
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-2">
            <button
              onClick={() => setActiveView('landing')}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors ${
                activeView === 'landing'
                  ? 'text-[#8C2D4A] bg-[#FAF7F2]'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100/60'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveView('services')}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors ${
                activeView === 'services'
                  ? 'text-[#8C2D4A] bg-[#FAF7F2]'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100/60'
              }`}
            >
              Services & Pricing
            </button>
            <button
              onClick={onOpenShop}
              className="px-4 py-2 text-xs font-semibold text-stone-700 hover:text-stone-900 hover:bg-stone-100/60 rounded-xl transition-colors"
            >
              Boutique Store
            </button>

            {/* Dashboard Link only accessible when logged in */}
            {isAuthenticated && currentUser && (
              <button
                onClick={() => setActiveView('dashboard')}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5 ${
                  activeView === 'dashboard'
                    ? 'text-[#8C2D4A] bg-[#FAF7F2] font-bold ring-1 ring-[#8C2D4A]/20'
                    : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100/60'
                }`}
              >
                <span>My Dashboard</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${currentBadge.color}`}
                >
                  {currentBadge.label}
                </span>
              </button>
            )}
          </nav>

          {/* Right Action CTAs */}
          <div className="flex items-center gap-3">
            {/* Notification Bell (Only for authenticated users) */}
            {isAuthenticated && (
              <button
                onClick={onOpenNotifications}
                className="relative p-2 rounded-xl text-stone-700 hover:bg-stone-100 transition-colors"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCountForCurrentRole > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#8C2D4A] text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse">
                    {unreadCountForCurrentRole}
                  </span>
                )}
              </button>
            )}

            {/* Cart Icon */}
            <button
              onClick={onOpenCart}
              className="relative p-2 rounded-xl text-stone-700 hover:bg-stone-100 transition-colors"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#8C2D4A] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Book Now Button */}
            <button
              onClick={() => onOpenBooking()}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2.5 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm hover:shadow transition-all"
            >
              <Calendar className="w-3.5 h-3.5" />
              Book Appointment
            </button>

            {/* Authenticated Profile / Login Button */}
            {isAuthenticated && currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-xl border border-[#E8DFC8] bg-[#FAF7F2] hover:bg-white transition-all shadow-xs"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-8 h-8 rounded-full object-cover border border-[#D4AF37]"
                  />
                  <div className="hidden lg:block text-left pr-1">
                    <div className="text-xs font-bold text-stone-900 leading-tight">
                      {currentUser.name}
                    </div>
                    <div className="text-[10px] text-stone-500 uppercase tracking-wider">
                      {currentUser.role}
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
                </button>

                {roleDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#E8DFC8] py-2 z-50 animate-fadeIn">
                    <div className="px-4 py-3 border-b border-[#F3EDE2]">
                      <p className="text-xs font-bold text-stone-900">{currentUser.name}</p>
                      <p className="text-[11px] text-stone-500">{currentUser.email}</p>
                      <div className="mt-1.5">
                        <span className={`inline-block text-[10px] px-2.5 py-0.5 rounded-md font-semibold ${currentBadge.color}`}>
                          {currentBadge.label}
                        </span>
                      </div>
                    </div>

                    <div className="p-2 space-y-1">
                      <button
                        onClick={() => {
                          setActiveView('dashboard');
                          setRoleDropdownOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 text-xs text-stone-700 hover:bg-[#FAF7F2] rounded-lg transition-colors font-semibold flex items-center justify-between"
                      >
                        <span>Access Dashboard</span>
                        <UserCheck className="w-4 h-4 text-[#8C2D4A]" />
                      </button>

                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-3 py-2 text-xs text-rose-700 hover:bg-rose-50 rounded-lg transition-colors font-semibold flex items-center justify-between"
                      >
                        <span>Logout Session</span>
                        <LogOut className="w-4 h-4 text-rose-600" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#8C2D4A] text-[#8C2D4A] hover:bg-[#8C2D4A] hover:text-white text-xs font-bold uppercase tracking-wider transition-all"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-stone-600 hover:text-stone-900 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#E8DFC8] space-y-2 animate-fadeIn">
            <button
              onClick={() => {
                setActiveView('landing');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 rounded-lg"
            >
              Home
            </button>
            <button
              onClick={() => {
                setActiveView('services');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 rounded-lg"
            >
              Services & Pricing
            </button>
            <button
              onClick={() => {
                onOpenShop();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 rounded-lg"
            >
              Boutique Store
            </button>

            {isAuthenticated && currentUser ? (
              <>
                <button
                  onClick={() => {
                    setActiveView('dashboard');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 rounded-lg flex items-center justify-between"
                >
                  <span>My Role Dashboard</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${currentBadge.color}`}>
                    {currentBadge.label}
                  </span>
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-50 rounded-lg flex items-center justify-between"
                >
                  <span>Logout</span>
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  onOpenAuth();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-xs font-bold text-[#8C2D4A] hover:bg-stone-50 rounded-lg flex items-center gap-1.5"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In / Register</span>
              </button>
            )}

            <div className="pt-2 px-4">
              <button
                onClick={() => {
                  onOpenBooking();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 bg-[#8C2D4A] text-white text-xs font-bold uppercase tracking-wider rounded-xl text-center"
              >
                Book Appointment
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
