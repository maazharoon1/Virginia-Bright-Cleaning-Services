import React, { useState } from 'react';
import { 
  Sparkles, 
  Phone, 
  MessageCircle, 
  MapPin, 
  Facebook, 
  Send, 
  CheckCircle2, 
  Clock,
  ShieldCheck
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/cleaningData';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Carpet Cleaning');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMessage('Please provide your name and phone number.');
      return;
    }
    setErrorMessage('');
    setIsSubmitted(true);
  };

  const handleWhatsAppRedirect = () => {
    const text = encodeURIComponent(
      `Hello Virginia Bright Cleaning Services!\nName: ${name || 'Client'}\nPhone: ${phone || 'Not provided'}\nService Needed: ${service}\nMessage: ${message || 'Inquiring about cleaning services in Miami, FL.'}`
    );
    window.open(`https://wa.me/18045498626?text=${text}`, '_blank');
  };

  return (
    <div className="space-y-16 pb-16" id="contact-page">
      {/* 1. Header */}
      <section className="bg-gradient-to-b from-white via-sky-50/40 to-slate-50 border-b border-slate-200/70 pt-10 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-bold uppercase tracking-wider border border-pink-200">
              <Sparkles className="w-3.5 h-3.5" />
              Direct Communication
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
              Contact Virginia Bright Cleaning
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Get in touch for professional carpet cleaning and residential deep cleaning in Miami, Florida.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Main Contact Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-pink-600">
                Verified Channels
              </span>
              <h2 className="text-2xl font-black text-slate-900 font-heading">
                We're Ready to Help in Miami
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Connect with us through any of our official channels for fast response times, scheduling, and quote inquiries.
              </p>
            </div>

            {/* Direct Cards */}
            <div className="space-y-3">
              {/* WhatsApp Card */}
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 flex items-start gap-4 transition-all group"
                id="contact-whatsapp-link"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-emerald-950 font-heading">WhatsApp Instant Chat</h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-800">Fastest</span>
                  </div>
                  <p className="text-xs text-emerald-800 font-semibold mt-0.5">+1 804-549-8626</p>
                  <p className="text-[11px] text-emerald-700 mt-1">Send photos and request immediate quotes</p>
                </div>
              </a>

              {/* Phone Card */}
              <a
                href={BUSINESS_INFO.phoneTel}
                className="p-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white flex items-start gap-4 transition-all shadow-md group"
                id="contact-phone-link"
              >
                <div className="w-12 h-12 rounded-xl bg-pink-600 text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-white font-heading">Direct Phone Call</h3>
                  <p className="text-xs text-pink-300 font-semibold mt-0.5">{BUSINESS_INFO.phoneFormatted}</p>
                  <p className="text-[11px] text-slate-400 mt-1">Direct voice line for questions & bookings</p>
                </div>
              </a>

              {/* Facebook Card */}
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-blue-50 hover:bg-blue-100 border border-blue-200 flex items-start gap-4 transition-all group"
                id="contact-facebook-link"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                  <Facebook className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-blue-950 font-heading">Facebook Profile</h3>
                  <p className="text-xs text-blue-800 font-semibold mt-0.5">Virginia Bright Cleaning Services</p>
                  <p className="text-[11px] text-blue-700 mt-1">View updates and message our page</p>
                </div>
              </a>

              {/* Location Card */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 flex items-start gap-3 text-slate-700">
                <MapPin className="w-5 h-5 text-pink-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Service Location</h3>
                  <p className="text-xs text-slate-600 font-medium mt-0.5">
                    Miami, Florida (Serving Miami, Brickell, Coral Gables, Miami Beach & nearby)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Quote Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl" id="contact-form-container">
              <div className="space-y-1 mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading">
                  Send a Message or Request a Quote
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  Fill out the details below and we will get back to you promptly.
                </p>
              </div>

              {isSubmitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xl font-bold text-slate-900 font-heading">
                      Message Sent Successfully!
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto">
                      Thank you for contacting Virginia Bright Cleaning Services. We have received your details.
                    </p>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleWhatsAppRedirect}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Direct via WhatsApp</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 font-semibold">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1.5" htmlFor="contact-name">
                        Your Full Name <span className="text-pink-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Carlos Rivera"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-xs focus:ring-2 focus:ring-pink-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1.5" htmlFor="contact-phone">
                        Phone Number <span className="text-pink-600">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +1 305-555-0199"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-xs focus:ring-2 focus:ring-pink-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1.5" htmlFor="contact-service">
                      Cleaning Service
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-xs bg-white focus:ring-2 focus:ring-pink-500 focus:outline-none"
                    >
                      <option value="Carpet Cleaning">Carpet Cleaning (Miami, FL)</option>
                      <option value="Oven & Stove Degreasing">Oven & Stove Degreasing</option>
                      <option value="Microwave & Appliance Sanitization">Microwave & Appliance Sanitization</option>
                      <option value="Residential Deep House Clean">Residential Deep House Clean</option>
                      <option value="Wall & Baseboard Detailing">Wall & Baseboard Detailing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1.5" htmlFor="contact-message">
                      Message / Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about the rooms, specific stains, or preferred schedule in Miami..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-xs focus:ring-2 focus:ring-pink-500 focus:outline-none resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-pink-600/25 flex items-center justify-center gap-2 transition-all active:scale-98"
                      id="contact-submit-btn"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
