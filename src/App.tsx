import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { LightboxModal } from './components/LightboxModal';
import { HomePage } from './pages/HomePage';
import { CarpetCleaningPage } from './pages/CarpetCleaningPage';
import { BeforeAfterPage } from './pages/BeforeAfterPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ContactPage } from './pages/ContactPage';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from './data/cleaningData';

export default function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [quoteModalOpen, setQuoteModalOpen] = useState<boolean>(false);
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState<string>('Carpet Cleaning');

  // Lightbox State
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [lightboxData, setLightboxData] = useState<{
    imageUrl: string;
    title: string;
    caption?: string;
  }>({
    imageUrl: '',
    title: '',
  });

  const handleOpenQuote = (serviceName?: string) => {
    if (serviceName) {
      setSelectedServiceForQuote(serviceName);
    } else {
      setSelectedServiceForQuote('Carpet Cleaning');
    }
    setQuoteModalOpen(true);
  };

  const handleZoomImage = (imageUrl: string, title: string, caption?: string) => {
    setLightboxData({ imageUrl, title, caption });
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-pink-500 selection:text-white">
      {/* Top Sticky Responsive Navigation */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenQuote={handleOpenQuote}
      />

      {/* Main Page Content Router */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            setActivePage={setActivePage}
            onOpenQuote={handleOpenQuote}
            onZoomImage={handleZoomImage}
          />
        )}
        {activePage === 'carpet-cleaning' && (
          <CarpetCleaningPage
            setActivePage={setActivePage}
            onOpenQuote={handleOpenQuote}
            onZoomImage={handleZoomImage}
          />
        )}
        {activePage === 'before-after' && (
          <BeforeAfterPage
            onOpenQuote={handleOpenQuote}
            onZoomImage={handleZoomImage}
          />
        )}
        {activePage === 'gallery' && (
          <GalleryPage
            onOpenQuote={handleOpenQuote}
            onZoomImage={handleZoomImage}
          />
        )}
        {activePage === 'about' && (
          <AboutPage
            setActivePage={setActivePage}
            onOpenQuote={handleOpenQuote}
          />
        )}
        {activePage === 'reviews' && (
          <ReviewsPage
            onOpenQuote={handleOpenQuote}
          />
        )}
        {activePage === 'contact' && (
          <ContactPage />
        )}
      </main>

      {/* Floating Quick Action Widget for Mobile & Desktop */}
      <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2.5">
        <a
          href={BUSINESS_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-xl flex items-center gap-2 transition-all hover:scale-105 active:scale-95 group border-2 border-white"
          id="floating-whatsapp-btn"
          title="Chat with Virginia Bright on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 text-white" />
          <span className="hidden sm:inline font-heading">WhatsApp Chat</span>
        </a>
      </div>

      {/* Persistent Footer */}
      <Footer
        setActivePage={setActivePage}
        onOpenQuote={handleOpenQuote}
      />

      {/* Interactive Global Modals */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        preselectedService={selectedServiceForQuote}
      />

      <LightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        imageUrl={lightboxData.imageUrl}
        title={lightboxData.title}
        caption={lightboxData.caption}
      />
    </div>
  );
}
