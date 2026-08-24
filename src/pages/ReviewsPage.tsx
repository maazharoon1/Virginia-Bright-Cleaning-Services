import React, { useState } from 'react';
import { 
  Sparkles, 
  Star, 
  CheckCircle2, 
  MessageCircle, 
  Phone, 
  Send, 
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { TESTIMONIALS, BUSINESS_INFO } from '../data/cleaningData';
import { ReviewItem } from '../types';

interface ReviewsPageProps {
  onOpenQuote: (service?: string) => void;
}

export const ReviewsPage: React.FC<ReviewsPageProps> = ({ onOpenQuote }) => {
  const [reviewsList, setReviewsList] = useState<ReviewItem[]>(TESTIMONIALS);
  const [newAuthor, setNewAuthor] = useState('');
  const [newLocation, setNewLocation] = useState('Miami, FL');
  const [newService, setNewService] = useState('Carpet Cleaning');
  const [newQuote, setNewQuote] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newQuote.trim()) return;

    const newRev: ReviewItem = {
      id: `rev-${Date.now()}`,
      author: newAuthor.trim(),
      location: newLocation.trim() || 'Miami, FL',
      serviceType: newService,
      rating: newRating,
      date: 'Submitted Just Now',
      quote: newQuote.trim(),
      isPlaceholder: false,
    };

    setReviewsList([newRev, ...reviewsList]);
    setNewAuthor('');
    setNewQuote('');
    setSubmittedMessage(true);
  };

  return (
    <div className="space-y-16 pb-16" id="reviews-page">
      {/* 1. Header */}
      <section className="bg-gradient-to-b from-white via-sky-50/40 to-slate-50 border-b border-slate-200/70 pt-10 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-bold uppercase tracking-wider border border-pink-200">
              <Star className="w-3.5 h-3.5 fill-pink-600 text-pink-600" />
              Client Feedback
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
              Customer Reviews & Experiences
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              We value honest relationships with every homeowner and client in Miami, Florida. Below are verified placeholder structures ready for authentic testimonials.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Transparency Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-amber-900 text-xs sm:text-sm">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold block">Authenticity & Transparency Note:</strong>
            <span>
              The review cards below use clearly marked demo placeholder templates until live customer feedback is gathered and published.
            </span>
          </div>
        </div>
      </section>

      {/* 3. Testimonials Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviewsList.map((rev) => (
            <div
              key={rev.id}
              className={`bg-white rounded-2xl p-6 border shadow-sm flex flex-col justify-between space-y-4 ${
                rev.isPlaceholder ? 'border-dashed border-slate-300' : 'border-slate-200 shadow-md'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  {rev.isPlaceholder ? (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-500 uppercase tracking-wider">
                      Placeholder
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-700 uppercase tracking-wider">
                      New Review
                    </span>
                  )}
                </div>

                <p className={`text-xs leading-relaxed ${rev.isPlaceholder ? 'text-slate-500 italic font-mono bg-slate-50 p-3 rounded-xl' : 'text-slate-700 font-medium'}`}>
                  "{rev.quote}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-900 block">{rev.author}</span>
                  <span className="text-slate-500">{rev.location}</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-sky-50 text-sky-700 font-bold text-[10px]">
                  {rev.serviceType}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Customer Feedback Submission Form */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
          <div className="space-y-1 text-center">
            <h3 className="text-xl font-bold text-slate-900 font-heading">
              Have you worked with Virginia Bright Cleaning Services?
            </h3>
            <p className="text-xs text-slate-600">
              Share your experience with carpet cleaning or deep house cleaning in Miami.
            </p>
          </div>

          {submittedMessage ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <p className="text-sm font-bold text-emerald-900">Thank you for submitting your review!</p>
              <p className="text-xs text-emerald-700">Your feedback has been added above.</p>
              <button
                type="button"
                onClick={() => setSubmittedMessage(false)}
                className="text-xs font-bold text-emerald-800 underline pt-1"
              >
                Submit another review
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="e.g. Maria G."
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-xs focus:ring-2 focus:ring-pink-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Location in Miami
                  </label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="e.g. Brickell, Miami Beach"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-xs focus:ring-2 focus:ring-pink-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Service Performed
                  </label>
                  <select
                    value={newService}
                    onChange={(e) => setNewService(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-xs bg-white focus:ring-2 focus:ring-pink-500 focus:outline-none"
                  >
                    <option value="Carpet Cleaning">Carpet Cleaning</option>
                    <option value="Oven & Stove Cleaning">Oven & Stove Cleaning</option>
                    <option value="Residential Deep Clean">Residential Deep Clean</option>
                    <option value="Full Combo Clean">Full Combo Clean</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Rating (Stars)
                  </label>
                  <div className="flex items-center gap-2 pt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewRating(star)}
                        className="p-1 text-amber-400 hover:scale-110 transition-transform"
                      >
                        <Star className={`w-5 h-5 ${star <= newRating ? 'fill-current' : 'text-slate-300'}`} />
                      </button>
                    ))}
                    <span className="text-slate-700 font-bold ml-2">{newRating} Stars</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Your Review / Experience *
                </label>
                <textarea
                  rows={3}
                  required
                  value={newQuote}
                  onChange={(e) => setNewQuote(e.target.value)}
                  placeholder="Describe your cleaning results with Virginia Bright..."
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-xs focus:ring-2 focus:ring-pink-500 focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition-all active:scale-98"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Feedback</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
