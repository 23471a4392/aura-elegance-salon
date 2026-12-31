import React from 'react';
import { Sparkles, MapPin, Phone, Mail, Clock, Globe, Share2, MessageCircle } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenShop: () => void;
  onSelectCategory?: (cat: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onOpenShop }) => {
  return (
    <footer className="bg-[#1E1917] text-[#F3EDE2] border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Philosophy */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#8C2D4A] flex items-center justify-center text-[#D4AF37] shadow-md">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-serif font-bold text-2xl tracking-tight text-white">
                Aura Elegance
              </span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed mb-6">
              Bengaluru's premier luxury beauty parlour, aesthetic spa, and holistic wellness sanctuary.
              Dedicated to bespoke treatments, certified master specialists, and clinical-grade hygiene standards.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#social"
                className="w-8 h-8 rounded-full bg-stone-800 hover:bg-[#8C2D4A] flex items-center justify-center text-stone-300 hover:text-white transition-colors"
                title="Website & Portals"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="#social"
                className="w-8 h-8 rounded-full bg-stone-800 hover:bg-[#8C2D4A] flex items-center justify-center text-stone-300 hover:text-white transition-colors"
                title="Share & Social"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="#social"
                className="w-8 h-8 rounded-full bg-stone-800 hover:bg-[#8C2D4A] flex items-center justify-center text-stone-300 hover:text-white transition-colors"
                title="Direct Concierge Chat"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Signature Services */}
          <div>
            <h4 className="font-serif font-bold text-sm tracking-wider uppercase text-[#D4AF37] mb-4">
              Signature Services
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => onOpenBooking()}>
                Laser Hair Reduction (Diode Tri-Beam)
              </li>
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => onOpenBooking()}>
                Rica Liposoluble Waxing & Full Body Care
              </li>
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => onOpenBooking()}>
                Antimicrobial Eyebrow Arch Sculpting
              </li>
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => onOpenBooking()}>
                Butterfly Cut & Keratin Straightening
              </li>
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => onOpenBooking()}>
                Hydra Dew Deep Moisture Facial
              </li>
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => onOpenBooking()}>
                HD Royal Bridal Reception Glam
              </li>
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => onOpenBooking()}>
                Rose Quartz Manicure & Callus Pedicure
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Hours */}
          <div>
            <h4 className="font-serif font-bold text-sm tracking-wider uppercase text-[#D4AF37] mb-4">
              Salon Location & Hours
            </h4>
            <ul className="space-y-3 text-xs text-stone-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8C2D4A] shrink-0 mt-0.5" />
                <span>42, Lavelle Road, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka 560001</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#8C2D4A] shrink-0" />
                <span>+91 98765 43210 / +91 80 4123 9988</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#8C2D4A] shrink-0" />
                <span>concierge@auraelegance.com</span>
              </li>
              <li className="flex items-start gap-2.5 pt-1 border-t border-stone-800">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Monday – Sunday:</p>
                  <p>09:00 AM – 08:30 PM (No weekly closure)</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Links & Safety Guarantee */}
          <div>
            <h4 className="font-serif font-bold text-sm tracking-wider uppercase text-[#D4AF37] mb-4">
              Our Safety Standards
            </h4>
            <div className="bg-stone-900/80 p-4 rounded-xl border border-stone-800 text-xs text-stone-400 space-y-2 mb-4">
              <p className="text-white font-semibold">100% Sterilization Guarantee</p>
              <p className="text-[11px] leading-relaxed">
                All metallic tools undergo hospital-grade ultrasonic and UV autoclave cycles between clients. Single-use disposables utilized for all skin treatments.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={onOpenBooking}
                className="flex-1 py-2 px-3 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-[11px] font-bold rounded-lg uppercase tracking-wider transition-colors text-center"
              >
                Book Visit
              </button>
              <button
                onClick={onOpenShop}
                className="flex-1 py-2 px-3 bg-stone-800 hover:bg-stone-700 text-white text-[11px] font-bold rounded-lg uppercase tracking-wider transition-colors text-center"
              >
                Buy Products
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© 2026 Aura Elegance Luxury Wellness LLP. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-stone-400 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-stone-400 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-stone-400 cursor-pointer">Hygiene Protocols</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
