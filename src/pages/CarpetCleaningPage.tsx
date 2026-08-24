import React from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  Phone, 
  MessageCircle, 
  MapPin, 
  ArrowRight, 
  Layers, 
  ShieldCheck, 
  Sun,
  Eye,
  SlidersHorizontal,
  Home
} from 'lucide-react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { BUSINESS_INFO, BEFORE_AFTER_ITEMS, WORK_IMAGES } from '../data/cleaningData';

interface CarpetCleaningPageProps {
  onOpenQuote: (service?: string) => void;
  onZoomImage: (imgUrl: string, title: string, caption?: string) => void;
  setActivePage: (page: string) => void;
}

export const CarpetCleaningPage: React.FC<CarpetCleaningPageProps> = ({
  onOpenQuote,
  onZoomImage,
  setActivePage,
}) => {
  const carpetBeforeAfter = BEFORE_AFTER_ITEMS.find((item) => item.id === 'carpet-fiber-refresh') || BEFORE_AFTER_ITEMS[3];

  return (
    <div className="space-y-16 pb-16" id="carpet-cleaning-page">
      {/* 1. Page Header */}
      <section className="bg-gradient-to-b from-white via-sky-50/50 to-slate-50 border-b border-slate-200/70 pt-10 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-bold uppercase tracking-wider border border-pink-200">
              <Sparkles className="w-3.5 h-3.5" />
              Primary Specialty
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
              Professional Carpet Cleaning in Miami, Florida
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
              Restore the brightness, freshness, and comfort of your home’s carpeted spaces with Virginia Bright Cleaning Services.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenQuote('Carpet Cleaning')}
                className="px-6 py-3.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-extrabold text-sm shadow-md shadow-pink-600/25 flex items-center gap-2 transition-all active:scale-95"
              >
                <Sparkles className="w-4 h-4" />
                <span>Request Carpet Cleaning Estimate</span>
              </button>
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center gap-2 shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Carpet Transformation Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-extrabold text-pink-600 uppercase tracking-wider">
              Visual Transformation
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading tracking-tight">
              See the Difference in High-Traffic Carpeted Rooms
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Over time, carpets accumulate dirt from foot traffic, dust, and daily living. Our cleaning approach revitalizes dull fibers and leaves visible grooming lines that highlight a clean, refreshed finish.
            </p>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-pink-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 font-semibold block">Refreshes Carpet Appearance</strong>
                  <span>Lifts dull grey cast and restores brighter, vibrant fiber tones.</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-pink-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 font-semibold block">Removes Visible Dirt & Grime</strong>
                  <span>Targets high-use walkways, entryways, living areas, and hallways.</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-pink-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 font-semibold block">Enhances Room Comfort & Freshness</strong>
                  <span>Leaves carpeted living spaces looking clean, tidy, and welcoming.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <BeforeAfterSlider
              item={carpetBeforeAfter}
              onZoom={(url, title) => onZoomImage(url, title, carpetBeforeAfter.description)}
            />
          </div>
        </div>
      </section>

      {/* 3. General Benefits of Professional Carpet Cleaning */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl">
          <div className="max-w-3xl space-y-3 mb-10">
            <span className="px-3 py-1 rounded-full bg-pink-500/20 text-pink-400 text-xs font-bold uppercase tracking-wider border border-pink-500/30">
              Why Clean Your Carpets
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-heading text-white">
              Key Benefits for Miami Homes & Condos
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Consistent carpet care enhances both the appearance and the day-to-day comfort of your home.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white font-heading">Refreshed Appearance</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Revitalizes the visual appeal of carpeted rooms, creating a cleaner and more inviting atmosphere.
              </p>
            </div>

            <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white font-heading">Visible Dirt Removal</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Breaks down surface grime and lifts tracked-in particles that regular vacuuming can leave behind.
              </p>
            </div>

            <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Sun className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white font-heading">Fiber Brightness</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Restores the natural color balance of lighter carpets and fluffs matted high-traffic pathways.
              </p>
            </div>

            <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Home className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white font-heading">Cleaner Living Feel</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Gives living rooms, bedrooms, and offices a well-maintained and polished standard of cleanliness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Areas We Clean */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
          <div className="max-w-3xl space-y-3 mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-pink-600">
              Applications
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
              Carpet Cleaning Across Your Entire Space
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <h3 className="text-base font-bold text-slate-900 font-heading">Residential Living & Bedrooms</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Ideal for master bedrooms, children’s play areas, and family living rooms where comfort is key.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <h3 className="text-base font-bold text-slate-900 font-heading">Hallways & High-Traffic Paths</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Targeting corridors, stairs, and entry zones where foot traffic is highest and dirt settles quickly.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <h3 className="text-base font-bold text-slate-900 font-heading">Rental Turnovers & Move-Outs</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Preparing apartments, condos, and rental units across Miami with clean, presentable carpets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Booking CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-pink-600 via-pink-700 to-slate-900 rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-black font-heading text-white">
              Ready for clean, refreshed carpets in Miami?
            </h3>
            <p className="text-pink-100 text-sm">
              Contact Virginia Bright Cleaning Services today for a quick quote.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuote('Carpet Cleaning')}
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-extrabold text-sm shadow-lg transition-all active:scale-95"
            >
              Get Free Estimate
            </button>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center gap-2 shadow-lg transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
