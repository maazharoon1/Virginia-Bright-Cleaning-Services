import React from 'react';
import { 
  Sparkles, 
  MapPin, 
  Phone, 
  MessageCircle, 
  CheckCircle2, 
  Facebook, 
  ShieldCheck, 
  Heart,
  SlidersHorizontal,
  Eye
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { BUSINESS_INFO, WORK_IMAGES } from '../data/cleaningData';

interface AboutPageProps {
  onOpenQuote: (service?: string) => void;
  setActivePage: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenQuote, setActivePage }) => {
  return (
    <div className="space-y-16 pb-16" id="about-page">
      {/* 1. Header */}
      <section className="bg-gradient-to-b from-white via-sky-50/40 to-slate-50 border-b border-slate-200/70 pt-10 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-bold uppercase tracking-wider border border-pink-200">
              <Sparkles className="w-3.5 h-3.5" />
              About Our Business
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
              About Virginia Bright Cleaning Services
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Professional carpet and residential deep cleaning serving Miami, Florida with a focus on real, noticeable cleaning transformations.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Business Profile & Identity */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-pink-600">
                Our Commitment
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
                Dedicated to Bright, Spotless Spaces in Miami
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Virginia Bright Cleaning Services specializes in restoring the freshness and cleanliness of residential carpets, heavy kitchen appliances, and living environments. We believe that true cleanliness is visible in every corner, fiber, and surface.
              </p>
            </div>

            {/* Editable Company Story Placeholder */}
            <div className="p-4 rounded-2xl bg-slate-100 border border-dashed border-slate-300 text-xs text-slate-600 space-y-1">
              <span className="font-bold text-slate-800 uppercase tracking-wider block text-[11px]">
                Business Narrative:
              </span>
              <p className="italic text-slate-500">
                [Add company story here — custom story, background, and specific mission statements can be seamlessly added here.]
              </p>
            </div>

            {/* Verified Facts & Standards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1 shadow-xs">
                <div className="flex items-center gap-1.5 text-pink-600 font-bold text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>Miami, Florida</span>
                </div>
                <p className="text-xs text-slate-500">
                  Local cleaning service operating across Miami and surrounding areas.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1 shadow-xs">
                <div className="flex items-center gap-1.5 text-sky-600 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Carpet & Deep Clean</span>
                </div>
                <p className="text-xs text-slate-500">
                  Primary focus on carpet revival, oven restoration, and deep detail work.
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="px-6 py-3 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-extrabold text-sm shadow-md transition-all active:scale-95"
              >
                Request Free Quote
              </button>
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center gap-2 shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Right Visual Card */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-slate-200 shadow-xl space-y-6 text-center">
              <div className="flex justify-center">
                <Logo size="lg" />
              </div>
              <div className="space-y-2 border-t border-slate-100 pt-5">
                <h3 className="text-xl font-black text-slate-900 font-heading">
                  Virginia Bright Cleaning Services
                </h3>
                <p className="text-xs font-bold text-sky-700 uppercase tracking-widest">
                  Miami, Florida • Official Brand
                </p>
                <p className="text-xs text-slate-500 leading-relaxed pt-1">
                  Connecting directly with customers for verified carpet cleaning and residential deep cleaning solutions.
                </p>
              </div>

              <div className="pt-2 flex items-center justify-center gap-3">
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-800 text-xs font-bold flex items-center gap-2 transition-all border border-slate-200"
                >
                  <Facebook className="w-4 h-4" />
                  <span>Facebook Profile</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Cleaning Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-8">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-pink-400">
              Our Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-heading text-white">
              What Defines Virginia Bright Cleaning
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-800/90 border border-slate-700 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center mb-3">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white font-heading">Visible Results</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                We take pride in before & after transformations that speak for themselves without exaggeration.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-800/90 border border-slate-700 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center mb-3">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white font-heading">Detail-Oriented Care</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                From grease in oven corners to matted carpet fibers, we focus on the areas that need dedicated attention.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-800/90 border border-slate-700 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white font-heading">Direct Communication</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Reach us directly by phone or WhatsApp at +1 804-549-8626 with fast, friendly service.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
