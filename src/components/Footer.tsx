import React from 'react';
import { Phone, MessageCircle, MapPin, Sparkles, Facebook, Heart, ShieldCheck } from 'lucide-react';
import { Logo } from './Logo';
import { BUSINESS_INFO } from '../data/cleaningData';

interface FooterProps {
  setActivePage: (page: string) => void;
  onOpenQuote: (service?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage, onOpenQuote }) => {
  const handleNav = (page: string) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800" id="site-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top Highlight Banner */}
        <div className="bg-gradient-to-r from-slate-800 via-slate-800/90 to-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-700/70 mb-14 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/20 text-pink-400 text-xs font-bold uppercase tracking-wider border border-pink-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              Miami Carpet & Deep Cleaning
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              Ready to restore your carpets & home?
            </h3>
            <p className="text-slate-400 text-sm max-w-xl">
              Get in touch with Virginia Bright Cleaning Services today for a quick quote in Miami, Florida.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="px-6 py-3 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-bold text-sm shadow-lg shadow-pink-600/30 transition-all active:scale-95"
            >
              Get Free Estimate
            </button>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center gap-2 shadow-lg transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info & Official Logo */}
          <div className="space-y-4">
            <div className="inline-block bg-white p-3 rounded-2xl shadow-md border border-slate-700">
              <Logo size="md" onClick={() => handleNav('home')} />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Virginia Bright Cleaning Services delivers professional carpet cleaning and deep cleaning transformations across Miami, Florida.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-700"
                aria-label="Visit Facebook Profile"
                id="footer-facebook-link"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-700"
                aria-label="WhatsApp Contact"
                id="footer-whatsapp-icon"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href={BUSINESS_INFO.phoneTel}
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-pink-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-700"
                aria-label="Call Business Phone"
                id="footer-phone-icon"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Pages Navigation */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-pink-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('carpet-cleaning')} className="hover:text-pink-400 transition-colors">
                  Carpet Cleaning Service
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('before-after')} className="hover:text-pink-400 transition-colors">
                  Before & After Transformations
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('gallery')} className="hover:text-pink-400 transition-colors">
                  Photo Gallery & Results
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-pink-400 transition-colors">
                  About the Business
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('reviews')} className="hover:text-pink-400 transition-colors">
                  Customer Reviews
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-pink-400 transition-colors">
                  Contact & Bookings
                </button>
              </li>
            </ul>
          </div>

          {/* Primary Cleaning Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              Cleaning Specialties
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                <span>Professional Carpet Cleaning</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                <span>Oven Door & Cavity Degreasing</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                <span>Kitchen Cooktop & Coils Restoration</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                <span>Microwave & Appliance Sanitization</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                <span>Baseboard & Wall Trim Detailing</span>
              </li>
            </ul>
          </div>

          {/* Direct Verified Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              Contact & Location
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-pink-500 shrink-0 mt-0.5" />
                <span>Miami, Florida, United States</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <a href={BUSINESS_INFO.phoneTel} className="hover:text-white font-semibold block">
                    {BUSINESS_INFO.phoneFormatted}
                  </a>
                  <span className="text-xs text-slate-400">Voice Calls & Direct Contact</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <a href={BUSINESS_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300 font-semibold block">
                    +1 804-549-8626
                  </a>
                  <span className="text-xs text-slate-400">WhatsApp Instant Chat</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Virginia Bright Cleaning Services. All rights reserved.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Providing professional carpet & deep cleaning in Miami, FL</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
