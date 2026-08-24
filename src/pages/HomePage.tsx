import React from 'react';
import { 
  Sparkles, 
  Phone, 
  MessageCircle, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  SlidersHorizontal,
  Flame,
  Home,
  Check,
  Star,
  Eye,
  ChevronRight
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { BUSINESS_INFO, BEFORE_AFTER_ITEMS, GALLERY_ITEMS, SERVICES_LIST, TESTIMONIALS } from '../data/cleaningData';

interface HomePageProps {
  setActivePage: (page: string) => void;
  onOpenQuote: (service?: string) => void;
  onZoomImage: (imgUrl: string, title: string, caption?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  setActivePage,
  onOpenQuote,
  onZoomImage,
}) => {
  // Hero featured before/after item
  const heroBeforeAfter = BEFORE_AFTER_ITEMS[0]; // Oven transformation
  const carpetBeforeAfter = BEFORE_AFTER_ITEMS[3]; // Carpet restoration

  return (
    <div className="space-y-20 pb-16" id="home-page-container">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 bg-gradient-to-b from-white via-sky-50/40 to-slate-50 border-b border-slate-200/70">
        {/* Subtle decorative background circles */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[500px] h-[500px] bg-sky-100/50 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-[450px] h-[450px] bg-pink-100/40 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Value Proposition & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Local Miami Verified Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-slate-800 text-xs sm:text-sm font-bold shadow-sm border border-slate-200">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
                </span>
                <span className="text-slate-900 font-extrabold">Miami, Florida</span>
                <span className="text-slate-300">•</span>
                <span className="text-pink-600 font-bold">Carpet & Deep Cleaning Specialists</span>
              </div>

              {/* Main Headline */}
              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black text-slate-900 tracking-tight font-heading leading-[1.1]">
                  Virginia Bright <br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-sky-800 to-pink-600">
                    Cleaning Services
                  </span>
                </h1>
                <p className="text-xl sm:text-2xl font-bold text-slate-700 font-heading">
                  Professional Carpet Cleaning & Deep Cleaning in Miami, FL
                </p>
              </div>

              {/* Supporting Factual Copy */}
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Revitalize the appearance of tired carpets and home interiors. We lift visible grime, brighten surfaces, and restore a fresh, clean finish with meticulous attention to detail.
              </p>

              {/* Quick Feature Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-left max-w-xl mx-auto lg:mx-0">
                <div className="flex items-center gap-2 text-sm text-slate-700 font-semibold bg-white/80 p-2 rounded-xl border border-slate-200/60 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-pink-600 shrink-0" />
                  <span>Carpet Fiber Refresh & Stain Lifting</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700 font-semibold bg-white/80 p-2 rounded-xl border border-slate-200/60 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-pink-600 shrink-0" />
                  <span>Oven & Heavy Appliance Degreasing</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700 font-semibold bg-white/80 p-2 rounded-xl border border-slate-200/60 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-pink-600 shrink-0" />
                  <span>Residential Deep House Cleaning</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700 font-semibold bg-white/80 p-2 rounded-xl border border-slate-200/60 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-pink-600 shrink-0" />
                  <span>Serving Miami & Surrounding Areas</span>
                </div>
              </div>

              {/* Direct Action CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenQuote()}
                  className="w-full sm:w-auto px-7 py-4 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-extrabold text-base shadow-xl shadow-pink-600/25 flex items-center justify-center gap-2 transition-all active:scale-95"
                  id="hero-quote-btn"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Request Free Estimate</span>
                </button>

                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base shadow-lg flex items-center justify-center gap-2 transition-all"
                  id="hero-whatsapp-btn"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp Us</span>
                </a>

                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="w-full sm:w-auto px-5 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-base border border-slate-300 shadow-sm flex items-center justify-center gap-2 transition-all"
                  id="hero-phone-btn"
                >
                  <Phone className="w-4 h-4 text-pink-600" />
                  <span>{BUSINESS_INFO.phoneFormatted}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Hero Visual with Official Logo & Interactive Transformation */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-md bg-white rounded-2xl p-4 sm:p-5 shadow-xl border border-slate-200/90 relative">
                {/* Official Brand Badge at Top */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Logo size="sm" />
                    <div>
                      <span className="text-xs font-extrabold text-slate-900 block font-heading">Virginia Bright</span>
                      <span className="text-[10px] font-bold text-sky-700 uppercase tracking-wider block">Real Transformation Result</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActivePage('before-after')}
                    className="text-xs font-bold text-pink-600 hover:text-pink-700 flex items-center gap-1"
                  >
                    <span>View All</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Hero Interactive Comparison Slider */}
                <BeforeAfterSlider
                  item={heroBeforeAfter}
                  onZoom={(url, title) => onZoomImage(url, title, heroBeforeAfter.description)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE TRANSFORMATION SHOWCASE (Interactive Before & After Section) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 lg:p-12 text-white shadow-2xl relative overflow-hidden">
          {/* Subtle glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Section Header */}
          <div className="max-w-3xl space-y-3 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/20 text-pink-400 text-xs font-extrabold uppercase tracking-wider border border-pink-500/30">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              See The Difference
            </div>
            <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight">
              From Tired & Grimy to Fresh & Spotless
            </h2>
            <p className="text-slate-300 text-base sm:text-lg">
              Explore authentic cleaning transformations completed for clients. Drag the interactive sliders below to inspect the detail of our work.
            </p>
          </div>

          {/* Grid of 2 Featured Interactive Transformations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="text-slate-900">
              <BeforeAfterSlider
                item={carpetBeforeAfter}
                onZoom={(url, title) => onZoomImage(url, title, carpetBeforeAfter.description)}
              />
            </div>
            <div className="text-slate-900">
              <BeforeAfterSlider
                item={BEFORE_AFTER_ITEMS[1]} // Stovetop
                onZoom={(url, title) => onZoomImage(url, title, BEFORE_AFTER_ITEMS[1].description)}
              />
            </div>
          </div>

          {/* CTA below slider grid */}
          <div className="mt-10 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-300 text-center sm:text-left">
              Want to see more transformations including wall trim, baseboards, and microwaves?
            </p>
            <button
              type="button"
              onClick={() => setActivePage('before-after')}
              className="px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-extrabold text-sm flex items-center gap-2 transition-all shadow-md shrink-0"
              id="home-view-all-before-after-btn"
            >
              <span>Explore Dedicated Before & After Hub</span>
              <ArrowRight className="w-4 h-4 text-pink-600" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. CORE CLEANING SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="px-3.5 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-extrabold uppercase tracking-wider border border-sky-200">
            Professional Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-heading tracking-tight">
            Our Primary Cleaning Services in Miami
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Dedicated cleaning tailored to refresh carpets, detail heavy kitchen appliances, and revitalize living spaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES_LIST.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"
              id={`service-card-${service.id}`}
            >
              {/* Service Image Header */}
              <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-pink-600/90 backdrop-blur-sm uppercase tracking-wider">
                    {service.id === 'carpet-cleaning' ? 'Primary Focus' : 'Specialty Clean'}
                  </span>
                </div>
              </div>

              {/* Service Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 font-heading mb-1.5 group-hover:text-pink-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs font-semibold text-sky-700 mb-3">{service.tagline}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>

                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-800 block">
                      Key Highlights:
                    </span>
                    {service.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                        <Check className="w-3.5 h-3.5 text-pink-600 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (service.id === 'carpet-cleaning') {
                        setActivePage('carpet-cleaning');
                      } else {
                        onOpenQuote(service.title);
                      }
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-pink-600 hover:text-white text-slate-800 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <span>{service.id === 'carpet-cleaning' ? 'Explore Carpet Cleaning' : 'Request Estimate'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. GALLERY / REAL RESULTS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-slate-100/80 rounded-3xl p-6 sm:p-10 border border-slate-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-pink-600">
                Verified Work
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
                Finished Results & Job Gallery
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                Real photos showcasing the final cleaned results from Virginia Bright Cleaning Services.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActivePage('gallery')}
              className="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-900 font-bold text-xs border border-slate-300 shadow-xs flex items-center gap-2 transition-all shrink-0"
            >
              <span>View Full Photo Gallery</span>
              <ArrowRight className="w-3.5 h-3.5 text-pink-600" />
            </button>
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GALLERY_ITEMS.slice(0, 6).map((item) => (
              <div
                key={item.id}
                onClick={() => onZoomImage(item.imageUrl, item.title, item.caption)}
                className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="aspect-[4/3] bg-slate-900 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 bg-white">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold text-pink-600 uppercase tracking-wider">
                      {item.categoryLabel}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      {item.badge}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 font-heading truncate">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <span className="px-3.5 py-1.5 rounded-xl bg-pink-600 font-bold text-xs shadow-lg flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Image</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. REVIEWS PLACEHOLDER SECTION (Accurately Labeled) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <span className="px-3.5 py-1 rounded-full bg-pink-100 text-pink-800 text-xs font-extrabold uppercase tracking-wider border border-pink-200">
            Client Experience
          </span>
          <h2 className="text-3xl font-black text-slate-900 font-heading tracking-tight">
            Customer Reviews & Feedback
          </h2>
          <p className="text-slate-600 text-sm">
            We are dedicated to quality, reliability, and spotless outcomes. Real client feedback structure below:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between relative"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs italic text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-200/60 font-mono">
                  "{rev.quote}"
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-800 block">{rev.author}</span>
                  <span className="text-slate-500">{rev.location}</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-sky-50 text-sky-700 font-semibold text-[10px]">
                  {rev.serviceType}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-6">
          <button
            type="button"
            onClick={() => setActivePage('reviews')}
            className="text-xs font-bold text-slate-700 hover:text-pink-600 underline"
          >
            Visit dedicated Customer Reviews page or submit your feedback →
          </button>
        </div>
      </section>

      {/* 6. CALL TO ACTION STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white text-center sm:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl border border-slate-800">
          <div className="space-y-3 max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-black font-heading text-white">
              Get Your Free Carpet or Deep Cleaning Estimate
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Located in Miami, Florida? Reach out directly via WhatsApp or phone for immediate response and scheduling.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="px-6 py-3.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-extrabold text-sm shadow-xl shadow-pink-600/30 transition-all active:scale-95"
            >
              Request Free Estimate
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
