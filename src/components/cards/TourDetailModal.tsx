"use client";

import { Tour } from "@/lib/tools";

interface TourDetailModalProps {
  tour: Tour | null;
  isOpen: boolean;
  onClose: () => void;
  onBook: (tour: Tour) => void;
}

export function TourDetailModal({ tour, isOpen, onClose, onBook }: TourDetailModalProps) {
  if (!isOpen || !tour) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[90vh] rounded-2xl bg-chat-surface border border-chat-border shadow-2xl overflow-hidden animate-slide-up">
        {/* Header Image */}
        <div className="h-40 bg-gradient-to-br from-chat-accent/30 to-chat-accent/10 relative">
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl">
              {tour.destination === "egypt" && "🏛️"}
              {tour.destination === "jordan" && "🏜️"}
              {tour.destination === "bali" && "🌴"}
            </span>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Rating badge */}
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/50 text-white text-sm flex items-center gap-1">
            <span className="text-yellow-400">★</span>
            {tour.rating}
          </div>

          {/* Destination badge */}
          <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-white/20 text-white text-sm uppercase tracking-wider">
            {tour.destination}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-10rem)]">
          {/* Title & Price */}
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-chat-text">{tour.title}</h2>
              <p className="text-chat-text-secondary mt-1">
                {tour.departureDates.length} departure dates available
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-chat-accent">${tour.price.toLocaleString()}</p>
              <p className="text-sm text-chat-muted">per person</p>
            </div>
          </div>

          {/* Quick Info */}
          <div className="flex gap-4 mb-6">
            <div className="flex items-center gap-2 text-sm text-chat-text-secondary">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {tour.duration}
            </div>
            <div className="flex items-center gap-2 text-sm text-chat-text-secondary">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {tour.groupSize}
            </div>
          </div>

          {/* Highlights */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-chat-text uppercase tracking-wider mb-3">Highlights</h3>
            <div className="flex flex-wrap gap-2">
              {tour.highlights.map((highlight, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full bg-chat-accent/10 text-chat-accent text-sm"
                >
                  {highlight}
                </span>
              ))}
            </div>
          </div>

          {/* Itinerary */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-chat-text uppercase tracking-wider mb-3">Day-by-Day Itinerary</h3>
            <div className="space-y-3">
              {tour.itinerary.map((day) => (
                <div key={day.day} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-chat-elevated flex items-center justify-center">
                    <span className="text-sm font-bold text-chat-accent">D{day.day}</span>
                  </div>
                  <div className="flex-1 pt-1">
                    <h4 className="font-medium text-chat-text">{day.title}</h4>
                    <p className="text-sm text-chat-text-secondary mt-0.5">{day.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What's Included */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-chat-text uppercase tracking-wider mb-3">What's Included</h3>
            <div className="grid grid-cols-2 gap-2">
              {tour.included.map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-chat-text-secondary">
                  <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Dates */}
          {tour.departureDates && tour.departureDates.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-chat-text uppercase tracking-wider mb-3">Upcoming Departures</h3>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
                {tour.departureDates.slice(0, 5).map((date, i) => {
                  const startDate = new Date(date.date);
                  const endDate = new Date(date.endDate);
                  return (
                    <div
                      key={i}
                      className="flex-shrink-0 px-4 py-3 rounded-xl bg-chat-elevated border border-chat-border/50 min-w-[140px]"
                    >
                      <p className="text-sm font-medium text-chat-text">
                        {startDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </p>
                      <p className="text-xs text-chat-muted mt-0.5">
                        to {endDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </p>
                      <p className={`text-xs mt-2 ${date.spotsLeft <= 5 ? "text-red-400" : "text-emerald-400"}`}>
                        {date.spotsLeft} spots left
                      </p>
                    </div>
                  );
                })}
              </div>
              {tour.departureDates.length > 5 && (
                <p className="text-xs text-chat-muted mt-2">+ {tour.departureDates.length - 5} more dates available</p>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-chat-border/50 bg-chat-elevated/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-chat-muted">Total price</p>
              <p className="text-xl font-bold text-chat-text">${tour.price.toLocaleString()} <span className="text-sm font-normal text-chat-muted">USD</span></p>
            </div>
            <button
              onClick={() => {
                onBook(tour);
                onClose();
              }}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-chat-accent to-chat-accent-glow text-white font-medium hover:shadow-lg hover:shadow-chat-accent/25 transition-all"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

