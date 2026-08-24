import React, { useState } from 'react';
import { 
  Sparkles, 
  Eye, 
  MessageCircle, 
  Phone, 
  CheckCircle2, 
  Layers, 
  ZoomIn 
} from 'lucide-react';
import { GALLERY_ITEMS, BUSINESS_INFO } from '../data/cleaningData';
import { GalleryItem } from '../types';

interface GalleryPageProps {
  onZoomImage: (imgUrl: string, title: string, caption?: string) => void;
  onOpenQuote: (service?: string) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({
  onZoomImage,
  onOpenQuote,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Results' },
    { id: 'carpet', label: 'Carpet Results' },
    { id: 'kitchen', label: 'Kitchen & Range' },
    { id: 'appliances', label: 'Oven & Appliances' },
    { id: 'walls', label: 'Walls & Trim' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-12 pb-16" id="gallery-page">
      {/* 1. Header */}
      <section className="bg-gradient-to-b from-white via-sky-50/40 to-slate-50 border-b border-slate-200/70 pt-10 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-bold uppercase tracking-wider border border-pink-200">
              <Sparkles className="w-3.5 h-3.5" />
              Finished Results
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
              Work & Results Gallery
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Explore authentic photos showcasing the final cleaned results and attention to detail from Virginia Bright Cleaning Services across Miami, Florida.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* 3. Photo Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => onZoomImage(item.imageUrl, item.title, item.caption)}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
              id={`gallery-item-${item.id}`}
            >
              {/* Photo Area */}
              <div className="relative aspect-[4/3] bg-slate-900 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-slate-950/80 text-white backdrop-blur-sm shadow-md">
                    {item.categoryLabel}
                  </span>
                </div>
                {item.badge && (
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-emerald-600 text-white shadow-md">
                      {item.badge}
                    </span>
                  </div>
                )}
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 py-2 rounded-xl bg-pink-600 text-white text-xs font-bold shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    <ZoomIn className="w-4 h-4" />
                    <span>View Fullscreen</span>
                  </span>
                </div>
              </div>

              {/* Photo Caption */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3 bg-white">
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-heading group-hover:text-pink-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {item.caption}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-sky-700 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-pink-500" />
                    Miami, FL Work
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenQuote(item.title);
                    }}
                    className="text-xs font-bold text-pink-600 hover:text-pink-700"
                  >
                    Request Quote →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Bottom Contact CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-black font-heading text-white">
              Want similar results for your carpets or home?
            </h3>
            <p className="text-sm text-slate-400">
              Send us a photo of the area you’d like cleaned for an immediate estimate in Miami.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="px-6 py-3.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all active:scale-95"
            >
              Get Free Estimate
            </button>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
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
