import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User } from '../../types';
import { X, Sparkles, LogIn, UserPlus, AlertCircle, KeyRound, Info } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: User) => void;
  gateMessage?: string | null;
}

const DEMO_ACCOUNTS = [
  {
    role: 'Customer',
    name: 'Ananya Deshmukh',
    email: 'customer@example.com',
    pass: 'Customer@123',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
  },
  {
    role: 'Laser Specialist',
    name: 'Priya Sharma',
    email: 'priya.laser@parlour.com',
    pass: 'Priya@123',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80',
  },
  {
    role: 'Hair Stylist',
    name: 'Kavita Nair',
    email: 'kavita.hair@parlour.com',
    pass: 'Kavita@123',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80',
  },
  {
    role: 'Receptionist',
    name: 'Kavita Mehta',
    email: 'kavita.reception@parlour.com',
    pass: 'Kavita@123',
    avatar: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=100&auto=format&fit=crop&q=80',
  },
  {
    role: 'Salon Manager',
    name: 'Rajesh Kumar',
    email: 'rajesh.manager@parlour.com',
    pass: 'Rajesh@123',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
  },
  {
    role: 'Cleaning Staff',
    name: 'Sunita Devi',
    email: 'sunita.cleaning@parlour.com',
    pass: 'Sunita@123',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&auto=format&fit=crop&q=80',
  },
  {
    role: 'CEO / Owner',
    name: 'Radhika Singhania',
    email: 'radhika.ceo@parlour.com',
    pass: 'Radhika@123',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&auto=format&fit=crop&q=80',
  },
];

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  gateMessage,
}) => {
  const { login } = useApp();

  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [showDemoCredentials, setShowDemoCredentials] = useState(false);

  if (!isOpen) return null;

  const handleFillDemo = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setErrorMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Please enter both email address and password.');
      return;
    }

    const result = login(email, password);

    if (!result.success || !result.user) {
      setErrorMessage(result.message);
      return;
    }

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#8C2D4A', '#D4AF37'],
    });

    onSuccess(result.user);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#E8DFC8]">
        {/* Header */}
        <div className="p-6 bg-[#2D2422] text-[#F3EDE2] text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-12 h-12 rounded-full bg-[#8C2D4A] flex items-center justify-center text-[#D4AF37] mx-auto mb-2 shadow-md">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-white">
            {authMode === 'login' ? 'Sign In to Aura Elegance' : 'Create Customer Profile'}
          </h3>
          <p className="text-xs text-[#D4AF37] mt-1">
            Secure Role-Protected Portal Access
          </p>
        </div>

        {/* Gate Prompt Message if action was intercepted */}
        {gateMessage && (
          <div className="px-6 py-3 bg-amber-50 border-b border-amber-200 text-amber-900 text-xs font-semibold flex items-center gap-2">
            <Info className="w-4 h-4 text-amber-700 shrink-0" />
            <span>{gateMessage}</span>
          </div>
        )}

        {/* Error Alert */}
        {errorMessage && (
          <div className="mx-6 mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              placeholder="e.g. priya.laser@parlour.com or user@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900 focus:outline-none focus:border-[#8C2D4A]"
            />
            <p className="text-[10px] text-stone-400 mt-1">
              Any non-staff email (e.g. gmail.com, yahoo.com) logs in / enrolls automatically as a Customer.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Password *
            </label>
            <input
              type="password"
              required
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900 focus:outline-none focus:border-[#8C2D4A]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
          >
            <LogIn className="w-4 h-4" />
            Sign In & Access Dashboard
          </button>

          {/* Collapsible Demo Accounts Reference */}
          <div className="pt-3 border-t border-[#F3EDE2]">
            <button
              type="button"
              onClick={() => setShowDemoCredentials(!showDemoCredentials)}
              className="w-full flex items-center justify-between text-xs font-semibold text-stone-600 hover:text-[#8C2D4A] py-1"
            >
              <span className="flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-[#D4AF37]" />
                Demo Credentials Reference
              </span>
              <span className="text-[10px] text-stone-400">
                {showDemoCredentials ? 'Hide' : 'Click to View'}
              </span>
            </button>

            {showDemoCredentials && (
              <div className="mt-2.5 p-3 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-1.5 text-xs animate-fadeIn">
                <p className="text-[10px] text-stone-500 mb-1.5 font-medium">
                  Click any credential below to auto-fill into the login form:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {DEMO_ACCOUNTS.map((d, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleFillDemo(d.email, d.pass)}
                      className="text-left p-2.5 rounded-xl bg-white border border-[#E8DFC8] hover:border-[#8C2D4A] hover:shadow-xs transition-all flex items-center gap-2.5 group"
                    >
                      <img
                        src={d.avatar}
                        alt={d.name}
                        className="w-9 h-9 rounded-full object-cover border border-[#E8DFC8] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1 mb-0.5">
                          <span className="font-bold text-[11px] text-stone-900 truncate group-hover:text-[#8C2D4A]">
                            {d.name}
                          </span>
                          <span className="text-[9px] uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded bg-stone-100 text-stone-600 shrink-0">
                            {d.role}
                          </span>
                        </div>
                        <div className="text-[10px] text-stone-500 font-mono truncate">{d.email}</div>
                        <div className="text-[9px] text-stone-400 font-mono">Pass: {d.pass}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
