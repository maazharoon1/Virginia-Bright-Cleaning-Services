import React, { useEffect } from 'react';
import { X, MessageCircle, Phone, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cleaningData';

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  title: string;
  caption?: string;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  onClose,
  imageUrl,
  title,
  caption,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleWhatsAppInquiry = () => {
    const msg = encodeURIComponent(`Hello Virginia Bright Cleaning Services! I am interested in getting a quote for cleaning similar to: "${title}" in Miami, FL.`);
    window.open(`https://wa.me/18045498626?text=${msg}`, '_blank');
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md transition-opacity duration-300"
      onClick={onClose}
      id="lightbox-backdrop"
    >
      <div 
        className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
        id="lightbox-container"
      >
        {/* Top bar with title and close */}
        <div className="p-4 sm:p-5 flex items-center justify-between border-b border-slate-800 bg-slate-900/90 text-white">
          <div>
            <span className="text-xs font-bold text-pink-400 tracking-wider uppercase">Virginia Bright Cleaning • Real Result</span>
            <h3 className="text-lg font-bold text-slate-100 font-heading">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
            aria-label="Close image viewer"
            id="lightbox-close-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Image View */}
        <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-black flex items-center justify-center p-2">
          <img
            src={imageUrl}
            alt={title}
            className="max-h-full max-w-full object-contain rounded-lg shadow-lg"
          />
        </div>

        {/* Bottom Footer Info & Action */}
        <div className="p-4 sm:p-5 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-300 text-center sm:text-left">
            {caption || 'Authentic finished result from Virginia Bright Cleaning Services in Miami, Florida.'}
          </p>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleWhatsAppInquiry}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all shadow-md active:scale-95"
              id="lightbox-whatsapp-btn"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Quote This Job</span>
            </button>
            <a
              href={BUSINESS_INFO.phoneTel}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all border border-slate-700"
              id="lightbox-phone-btn"
            >
              <Phone className="w-3.5 h-3.5 text-pink-400" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
