import React, { useState } from 'react';
import { 
  Sparkles, 
  Filter, 
  SlidersHorizontal, 
  Layers, 
  CheckCircle2, 
  Phone, 
  MessageCircle,
  Eye
} from 'lucide-react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { BEFORE_AFTER_ITEMS, BUSINESS_INFO } from '../data/cleaningData';
import { BeforeAfterItem } from '../types';

interface BeforeAfterPageProps {
  onOpenQuote: (service?: string) => void;
  onZoomImage: (imgUrl: string, title: string, caption?: string) => void;
}

export const BeforeAfterPage: React.FC<BeforeAfterPageProps> = ({
  onOpenQuote,
  onZoomImage,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [comparisonMode, setComparisonMode] = useState<'slider' | 'sideBySide'>('slider');

  const categories = [
    { id: 'all', label: 'All Transformations' },
    { id: 'carpet', label: 'Carpet Cleaning' },
    { id: 'oven', label: 'Oven & Range' },
    { id: 'kitchen', label: 'Kitchen Cooktop' },
    { id: 'appliances', label: 'Microwave & Appliances' },
    { id: 'walls', label: 'Walls & Baseboards' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? BEFORE_AFTER_ITEMS
    : BEFORE_AFTER_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-12 pb-16" id="before-after-page">
      {/* 1. Header */}
      <section className="bg-gradient-to-b from-white via-sky-50/40 to-slate-50 border-b border-slate-200/70 pt-10 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-bold uppercase tracking-wider border border-pink-200">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Verified Case Studies
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
              Before & After Transformations
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Real cleaning transformations from Virginia Bright Cleaning Services in Miami, Florida. Inspect the details of our carpet and deep cleaning work using the interactive comparison tools below.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Filter & Controls Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Global Mode Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Default View:</span>
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setComparisonMode('slider')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                  comparisonMode === 'slider'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Interactive Slider
              </button>
              <button
                type="button"
                onClick={() => setComparisonMode('sideBySide')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                  comparisonMode === 'sideBySide'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Side-by-Side
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Transformation Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredItems.map((item) => (
            <BeforeAfterSlider
              key={`${item.id}-${comparisonMode}`}
              item={item}
              defaultMode={comparisonMode}
              onZoom={(url, title) => onZoomImage(url, title, item.description)}
            />
          ))}
        </div>
      </section>

      {/* 4. Bottom Contact Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-slate-800">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
              Have a similar cleaning project in Miami?
            </h3>
            <p className="text-sm text-slate-400">
              Send us photos or message us on WhatsApp for a fast quote.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="px-5 py-3 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95"
            >
              Get Free Estimate
            </button>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
