"use client";

import { useState } from "react";

export interface BookingDetails {
  tour?: {
    title: string;
    destination: string;
    duration: string;
    price: number;
  };
  date?: {
    start: string;
    end: string;
  };
  departureCity?: {
    city: string;
    code: string;
    country: string;
  };
  flight?: {
    airline: string;
    flightNumber: string;
    departure: string;
    arrival: string;
    price: number;
  };
  hotel?: {
    name: string;
    location: string;
    pricePerNight: number;
    nights: number;
    totalPrice: number;
  };
  activities?: {
    title: string;
    price: number;
  }[];
  travelers?: number;
}

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingDetails: BookingDetails;
  onComplete: (bookingId: string) => void;
}

export function CheckoutModal({ isOpen, onClose, bookingDetails, onComplete }: CheckoutModalProps) {
  const [step, setStep] = useState<"form" | "processing" | "success">("form");
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [bookingId, setBookingId] = useState("");

  const travelers = bookingDetails.travelers || 1;
  const tourPrice = bookingDetails.tour?.price || 0;
  const flightPrice = bookingDetails.flight?.price || 0;
  const hotelPrice = bookingDetails.hotel?.totalPrice || 0;
  const activitiesPrice = bookingDetails.activities?.reduce((sum, a) => sum + a.price, 0) || 0;
  const totalPrice = tourPrice + flightPrice + hotelPrice + activitiesPrice;

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      weekday: "short", month: "short", day: "numeric", year: "numeric"
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("processing");
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const id = `TRIAL-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingId(id);
    setStep("success");
    onComplete(id);
  };

  const handleClose = () => {
    setStep("form");
    setFormData({ name: "", email: "" });
    onClose();
  };

  if (!isOpen) return null;

  const destinationEmoji = {
    egypt: "🏛️",
    jordan: "🏜️",
    bali: "🌴",
  }[bookingDetails.tour?.destination || ""] || "✈️";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />

      <div className="relative w-full max-w-lg rounded-2xl bg-chat-surface border border-chat-border shadow-2xl animate-slide-up overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-chat-border/50 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-chat-text">
            {step === "success" ? "Booking Confirmed! 🎉" : "Complete Your Booking"}
          </h2>
          <button onClick={handleClose} className="p-1 rounded-lg text-chat-muted hover:text-chat-text hover:bg-chat-elevated transition-all">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {step === "form" && (
            <>
              {/* Trip Summary */}
              <div className="mb-6 space-y-4">
                {/* Tour Info */}
                {bookingDetails.tour && (
                  <div className="p-4 rounded-xl bg-chat-elevated border border-chat-border/50">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{destinationEmoji}</span>
                      <div className="flex-1">
                        <h3 className="font-semibold text-chat-text">{bookingDetails.tour.title}</h3>
                        <p className="text-sm text-chat-text-secondary capitalize">
                          {bookingDetails.tour.destination} • {bookingDetails.tour.duration}
                        </p>
                      </div>
                      <span className="text-lg font-bold text-chat-accent">${tourPrice}</span>
                    </div>
                  </div>
                )}

                {/* Date Info */}
                {bookingDetails.date && (
                  <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-chat-elevated/50 border border-chat-border/30">
                    <div className="w-10 h-10 rounded-lg bg-chat-accent/10 flex items-center justify-center">
                      <svg className="w-5 h-5 text-chat-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-chat-muted">Trip Dates</p>
                      <p className="text-sm text-chat-text">
                        {formatDate(bookingDetails.date.start)} → {formatDate(bookingDetails.date.end)}
                      </p>
                    </div>
                  </div>
                )}

                {/* Flight Info */}
                {bookingDetails.flight ? (
                  <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-chat-elevated/50 border border-chat-border/30">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-chat-muted">Flight</p>
                      <p className="text-sm text-chat-text">
                        {bookingDetails.flight.airline} {bookingDetails.flight.flightNumber}
                      </p>
                      <p className="text-xs text-chat-text-secondary">
                        {bookingDetails.departureCity?.city} → {bookingDetails.tour?.destination}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-chat-text">${flightPrice}</span>
                  </div>
                ) : bookingDetails.departureCity ? (
                  <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-chat-elevated/50 border border-chat-border/30">
                    <div className="w-10 h-10 rounded-lg bg-gray-500/10 flex items-center justify-center">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-chat-muted">Departure</p>
                      <p className="text-sm text-chat-text-secondary">Own arrangements from {bookingDetails.departureCity.city}</p>
                    </div>
                  </div>
                ) : null}

                {/* Hotel Info */}
                {bookingDetails.hotel && (
                  <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-chat-elevated/50 border border-chat-border/30">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                      <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-chat-muted">Hotel</p>
                      <p className="text-sm text-chat-text">{bookingDetails.hotel.name}</p>
                      <p className="text-xs text-chat-text-secondary">
                        {bookingDetails.hotel.nights} nights @ ${bookingDetails.hotel.pricePerNight}/night
                      </p>
                    </div>
                    <span className="text-sm font-medium text-chat-text">${hotelPrice}</span>
                  </div>
                )}

                {/* Activities Info */}
                {bookingDetails.activities && bookingDetails.activities.length > 0 && (
                  <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-chat-elevated/50 border border-chat-border/30">
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                      <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-chat-muted">Activities ({bookingDetails.activities.length})</p>
                      <p className="text-sm text-chat-text-secondary">
                        {bookingDetails.activities.map(a => a.title).join(", ")}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-chat-text">${activitiesPrice}</span>
                  </div>
                )}

                {/* Travelers */}
                {travelers > 1 && (
                  <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-chat-elevated/50 border border-chat-border/30">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                      <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-chat-muted">Travelers</p>
                      <p className="text-sm text-chat-text">{travelers} people</p>
                    </div>
                  </div>
                )}

                {/* Total */}
                <div className="flex justify-between items-center pt-3 border-t border-chat-border/50">
                  <span className="font-medium text-chat-text">Total</span>
                  <span className="text-2xl font-bold text-chat-accent">${totalPrice.toLocaleString()}</span>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-chat-text-secondary mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-chat-elevated border border-chat-border text-chat-text placeholder-chat-muted focus:outline-none focus:border-chat-accent transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm text-chat-text-secondary mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-chat-elevated border border-chat-border text-chat-text placeholder-chat-muted focus:outline-none focus:border-chat-accent transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="p-3 rounded-lg bg-chat-accent/10 border border-chat-accent/20">
                  <p className="text-xs text-chat-accent">
                    🔒 This is a demo checkout. No real payment will be processed.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-chat-accent to-chat-accent-glow text-white font-medium hover:shadow-lg hover:shadow-chat-accent/25 transition-all"
                >
                  Complete Booking
                </button>
              </form>
            </>
          )}

          {step === "processing" && (
            <div className="py-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-chat-accent/10 flex items-center justify-center animate-pulse">
                <svg className="w-8 h-8 text-chat-accent animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              </div>
              <p className="text-chat-text font-medium">Processing your booking...</p>
              <p className="text-sm text-chat-muted mt-1">This will just take a moment</p>
            </div>
          )}

          {step === "success" && (
            <div className="py-8 text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <svg className="w-10 h-10 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-chat-text mb-2">Booking Successful!</h3>
              <p className="text-chat-text-secondary mb-4">Your trip has been confirmed.</p>

              <div className="inline-block px-6 py-3 rounded-lg bg-chat-elevated border border-chat-border">
                <p className="text-xs text-chat-muted mb-1">Booking Reference</p>
                <p className="text-2xl font-bold text-chat-accent font-mono">{bookingId}</p>
              </div>

              <p className="text-sm text-chat-muted mt-4">
                A confirmation email has been sent to <span className="text-chat-text">{formData.email}</span>
              </p>

              <button
                onClick={handleClose}
                className="mt-6 px-6 py-2.5 rounded-lg bg-chat-elevated border border-chat-border text-chat-text hover:border-chat-accent/50 transition-all"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
