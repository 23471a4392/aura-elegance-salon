import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ServiceCategory, Service } from '../../types';
import {
  Sparkles,
  Calendar,
  ShoppingBag,
  ShieldCheck,
  Star,
  Clock,
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
  Scissors,
  Award,
  Users,
  Heart,
  ArrowRight
} from 'lucide-react';

interface LandingPageProps {
  onOpenBooking: (serviceId?: string) => void;
  onOpenShop: () => void;
  onOpenAuth: (message?: string, intendedAction?: () => void) => void;
  onOpenDashboard: () => void;
}

const SERVICE_CATEGORY_TABS: { id: ServiceCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Signature Services' },
  { id: 'laser', label: 'Laser Treatment' },
  { id: 'waxing', label: 'Waxing' },
  { id: 'threading', label: 'Threading' },
  { id: 'haircuts', label: 'Haircuts' },
  { id: 'hair_services', label: 'Hair Spa & Care' },
  { id: 'facial', label: 'Facials & Skin Care' },
  { id: 'manicure_pedicure', label: 'Mani & Pedi' },
  { id: 'makeup_bridal', label: 'Bridal & Glam' },
];

export const LandingPage: React.FC<LandingPageProps> = ({
  onOpenBooking,
  onOpenShop,
  onOpenAuth,
  onOpenDashboard,
}) => {
  const { services, currentUser } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'all'>('all');

  const handleBookClick = (serviceId?: string) => {
    if (!currentUser) {
      onOpenAuth('Please login to book an appointment.', () => onOpenBooking(serviceId));
      return;
    }
    onOpenBooking(serviceId);
  };

  const filteredServices = services.filter(
    (s) => selectedCategory === 'all' || s.category === selectedCategory
  );

  return (
    <div className="bg-[#FAF7F2] text-[#1E1917]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32 bg-gradient-to-b from-[#F3EDE2] via-[#FAF7F2] to-[#FAF7F2]">
        {/* Subtle Decorative Accents */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#8C2D4A]/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Text */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8C2D4A]/10 text-[#8C2D4A] text-xs font-semibold uppercase tracking-wider mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                Bengaluru's Haute Luxury Wellness Haven
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1E1917] tracking-tight leading-[1.15] mb-6">
                Redefining the Art of <span className="text-[#8C2D4A] italic font-normal">Elegance</span> & Wellness.
              </h1>

              <p className="text-sm sm:text-base text-stone-600 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8">
                Immerse yourself in precision aesthetic laser therapies, clinical skincare rituals,
                custom hair couture, and bespoke bridal pampering — delivered by certified master beauticians
                under sterile luxury hospital-grade protocols.
              </p>

              {/* Action CTAs */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <button
                  onClick={() => handleBookClick()}
                  className="flex items-center gap-2 px-7 py-3.5 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment
                </button>

                <button
                  onClick={onOpenShop}
                  className="flex items-center gap-2 px-6 py-3.5 bg-white hover:bg-[#FAF7F2] text-stone-800 border border-[#E8DFC8] text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm hover:shadow transition-all"
                >
                  <ShoppingBag className="w-4 h-4 text-[#8C2D4A]" />
                  Shop Products
                </button>

                <button
                  onClick={() => onOpenAuth()}
                  className="px-5 py-3.5 text-stone-600 hover:text-[#8C2D4A] text-xs font-semibold rounded-xl hover:bg-stone-100/50 transition-colors"
                >
                  Sign In / Register
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-6 pt-10 mt-10 border-t border-[#E8DFC8]/60 text-stone-700">
                <div>
                  <div className="font-serif text-2xl font-bold text-[#8C2D4A]">99.4%</div>
                  <div className="text-[11px] text-stone-500 uppercase tracking-wider">Client Satisfaction</div>
                </div>
                <div>
                  <div className="font-serif text-2xl font-bold text-[#1E1917]">100%</div>
                  <div className="text-[11px] text-stone-500 uppercase tracking-wider">Sterile Autoclave</div>
                </div>
                <div>
                  <div className="font-serif text-2xl font-bold text-[#D4AF37]">4.9★</div>
                  <div className="text-[11px] text-stone-500 uppercase tracking-wider">Verified Reviews</div>
                </div>
              </div>
            </div>

            {/* Right Hero Image Collage */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5]">
                  <img
                    src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&auto=format&fit=crop&q=80"
                    alt="Luxury Salon Interior"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
                      Private Treatment Suite
                    </p>
                    <p className="font-serif text-lg font-bold">
                      Aura Elegance • Lavelle Road Flagship
                    </p>
                  </div>
                </div>

                {/* Floating Micro Badge */}
                <div className="absolute -bottom-5 -left-5 bg-white p-4 rounded-2xl shadow-xl border border-[#E8DFC8] flex items-center gap-3 animate-float">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-stone-900">Hospital Cleanliness</div>
                    <div className="text-[10px] text-stone-500">ISO-grade sanitation verified</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT THE PARLOUR */}
      <section className="py-20 bg-white border-y border-[#E8DFC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8C2D4A]">
              Why Discerning Clients Choose Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E1917] mt-2 mb-4">
              Where Scientific Precision Meets Sanctuary Serenity
            </h2>
            <p className="text-stone-600 text-sm leading-relaxed">
              Founded by visionary aesthetician Radhika Singhania, Aura Elegance is created for clients who refuse to compromise between clinical efficacy and opulent relaxation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#E8DFC8] hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#8C2D4A] text-[#D4AF37] flex items-center justify-center mb-4 shadow-sm">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-base text-stone-900 mb-2">
                Certified Master Beauticians
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Specialists trained extensively in laser dermatological safety, precision haircut geometry, and advanced skin rejuvenation.
              </p>
            </div>

            <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#E8DFC8] hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#8C2D4A] text-[#D4AF37] flex items-center justify-center mb-4 shadow-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-base text-stone-900 mb-2">
                Hygiene & Autoclave Sterility
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Hospital-standard UV and autoclave decontamination between every appointment. 100% disposable sheets, gloves, and spatulas.
              </p>
            </div>

            <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#E8DFC8] hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#8C2D4A] text-[#D4AF37] flex items-center justify-center mb-4 shadow-sm">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-base text-stone-900 mb-2">
                Authentic Premium Products
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Only authentic formulations: L'Oréal Inoa, Kérastase, Olaplex, O3+ Clinicals, Rica Italy, and Forest Essentials Ayurvedic elixirs.
              </p>
            </div>

            <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#E8DFC8] hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#8C2D4A] text-[#D4AF37] flex items-center justify-center mb-4 shadow-sm">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-base text-stone-900 mb-2">
                Transparent & Fair Pricing
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Itemized GST tax invoices, zero hidden charges, and tailored consultation notes saved in your personal client dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES PREVIEW WITH CATEGORY TABS & REAL PRICING */}
      <section id="services-preview" className="py-20 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#8C2D4A]">
                Comprehensive Menu
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E1917] mt-1">
                Curated Beauty & Wellness Services
              </h2>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                Every service features exact duration, individual pricing, and certified specialist assignment.
              </p>
            </div>

            <button
              onClick={() => handleBookClick()}
              className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-bold text-[#8C2D4A] hover:text-[#6E1F36] uppercase tracking-wider"
            >
              Open Complete Booking Wizard <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8">
            {SERVICE_CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === tab.id
                    ? 'bg-[#8C2D4A] text-white shadow-md'
                    : 'bg-white text-stone-700 hover:bg-[#F3EDE2] border border-[#E8DFC8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.slice(0, 9).map((srv) => (
              <div
                key={srv.id}
                className="bg-white rounded-2xl border border-[#E8DFC8] overflow-hidden flex flex-col hover:shadow-xl transition-all group"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                  <img
                    src={srv.image}
                    alt={srv.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-[#8C2D4A] shadow-sm">
                    ₹{srv.price.toLocaleString('en-IN')}
                  </div>
                  {srv.bodyAreaOrType && (
                    <div className="absolute bottom-3 left-3 bg-[#1E1917]/80 text-white text-[10px] px-2.5 py-0.5 rounded-md font-medium">
                      Area: {srv.bodyAreaOrType}
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                        {srv.category.replace('_', ' ')}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-stone-500">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="font-semibold text-stone-700">{srv.rating}</span>
                        <span>({srv.reviewsCount})</span>
                      </div>
                    </div>

                    <h3 className="font-serif font-bold text-base text-stone-900 mb-2">
                      {srv.name}
                    </h3>
                    <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed mb-4">
                      {srv.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F3EDE2] flex items-center justify-between">
                    <span className="text-xs text-stone-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#D4AF37]" /> {srv.durationMinutes} mins
                    </span>

                    <button
                      onClick={() => handleBookClick(srv.id)}
                      className="px-4 py-2 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredServices.length > 9 && (
            <div className="text-center mt-10">
              <button
                onClick={() => handleBookClick()}
                className="px-6 py-3 bg-white border border-[#8C2D4A] text-[#8C2D4A] hover:bg-[#8C2D4A] hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm"
              >
                Browse All {filteredServices.length} Services in Booking Wizard
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. GALLERY & AMBIENCE */}
      <section className="py-20 bg-white border-y border-[#E8DFC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8C2D4A]">
              Salon Aesthetics
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E1917] mt-1 mb-3">
              Step Inside Our Lavelle Road Sanctuary
            </h2>
            <p className="text-xs sm:text-sm text-stone-500">
              A meticulously designed private haven featuring custom Italian velvet styling chairs, sound-damped facial suites, and private bridal lounges.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Grand Welcome Lobby',
                desc: 'Complimentary herbal teas and bespoke consultation',
                img: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=800&auto=format&fit=crop&q=80',
              },
              {
                title: 'Private Diode Laser Suite',
                desc: 'Medical-grade cooling tip lasers & sterilized disposables',
                img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&auto=format&fit=crop&q=80',
              },
              {
                title: 'Hair Couture & Wash Lounge',
                desc: 'Ergonomic Japanese wash basins with shiatsu scalp massage',
                img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&auto=format&fit=crop&q=80',
              },
              {
                title: 'Hydra Dew Facial & Spa Room',
                desc: 'Aromatherapy diffusion and ambient acoustic therapy',
                img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80',
              },
              {
                title: 'Royal Bridal Couture Suite',
                desc: 'Dedicated jewelry lighting, full-length 360° mirrors',
                img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&auto=format&fit=crop&q=80',
              },
              {
                title: 'Sterilization & Consumables Hub',
                desc: 'Hospital-grade autoclaves & UV clean chambers',
                img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop&q=80',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md border border-[#E8DFC8]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5 text-white">
                  <h4 className="font-serif font-bold text-base">{item.title}</h4>
                  <p className="text-xs text-[#D4AF37] mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="py-20 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8C2D4A]">
              Verified Client Experiences
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E1917] mt-1 mb-3">
              Words from Our Patrons
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Dr. Meera Chandrasekhar',
                role: 'Dermatologist & Regular Patron',
                review:
                  'As a physician, hygiene is my first metric. Priya and the team maintain true clinical sterility during diode laser sessions. Zero redness, painless cooling, and immaculate records.',
                rating: 5,
                service: 'Full Face Diode Laser',
              },
              {
                name: 'Pooja Hegde',
                role: 'Bride - September 2026',
                review:
                  'Tanvi handled my bridal reception makeup and saree draping. The HD airbrush lasted through 8 hours of photography without a single crease. Everyone praised the natural glow!',
                rating: 5,
                service: 'HD Royal Bridal Reception',
              },
              {
                name: 'Rhea Sengupta',
                role: 'Tech Executive, Indiranagar',
                review:
                  'Kavita did a butterfly cut on my thick wavy hair with a bouncy blowout. The booking was effortless, bill arrived instantly on WhatsApp, and the salon ambiance is pure bliss.',
                rating: 5,
                service: 'Butterfly Cut & Volume Blowout',
              },
            ].map((t, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-3">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed italic mb-4">
                    "{t.review}"
                  </p>
                </div>
                <div className="pt-4 border-t border-[#F3EDE2]">
                  <h5 className="font-bold text-xs text-stone-900">{t.name}</h5>
                  <p className="text-[11px] text-stone-400">{t.role}</p>
                  <span className="inline-block text-[10px] text-[#8C2D4A] font-semibold mt-1">
                    Verified: {t.service}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LOCATION & EMBEDDED MAP CARD */}
      <section className="py-20 bg-white border-t border-[#E8DFC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8C2D4A]">
                Visit Our Sanctuary
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#1E1917] mt-1 mb-4">
                Convenient Central Location in Bengaluru
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-6">
                Nestled off prestigious Lavelle Road with reserved valet parking, step right into tranquil luxury away from city hustle.
              </p>

              <div className="space-y-4 text-xs text-stone-700 bg-[#FAF7F2] p-6 rounded-2xl border border-[#E8DFC8]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8C2D4A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-stone-900">Flagship Parlour Address:</p>
                    <p>42, Lavelle Road, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka 560001</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#8C2D4A] shrink-0" />
                  <div>
                    <p className="font-bold text-stone-900">Direct Concierge:</p>
                    <p>+91 98765 43210 / +91 80 4123 9988</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#8C2D4A] shrink-0" />
                  <div>
                    <p className="font-bold text-stone-900">Email:</p>
                    <p>concierge@auraelegance.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#E8DFC8]">
                  <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-stone-900">Working Hours:</p>
                    <p>Monday – Sunday: 09:00 AM – 08:30 PM (All 7 Days)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Interactive Map Card */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl overflow-hidden border border-[#E8DFC8] shadow-xl bg-stone-100 aspect-[16/10]">
                {/* Visual Map Representation */}
                <iframe
                  title="Aura Elegance Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.989725838082!2d77.59604817578335!3d12.97246511485906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae16790a880945%3A0x6a0c0ad75b481977!2sLavelle%20Road%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-[#E8DFC8] shadow-md text-xs">
                  <p className="font-bold text-stone-900">Aura Elegance Salon & Spa</p>
                  <p className="text-[10px] text-stone-500">Valet Parking Available at Entrance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
