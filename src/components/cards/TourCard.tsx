"use client";

import { Tour } from "@/lib/tools";

interface TourCardProps {
  tour: Tour;
  onViewDetails?: (tour: Tour) => void;
  onBook?: (tour: Tour) => void;
}

export function TourCard({ tour, onViewDetails }: TourCardProps) {
  // Get next available departure date
  const nextDeparture = tour.departureDates?.[0];
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <div className="w-full rounded-xl overflow-hidden bg-chat-surface border border-chat-border/50 shadow-lg">
      {/* Header Image Placeholder */}
      <div className="h-28 bg-gradient-to-br from-chat-accent/20 to-chat-accent/5 flex items-center justify-center relative">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 text-center">
          <span className="text-3xl">
            {tour.destination === "egypt" && "🏛️"}
            {tour.destination === "jordan" && "🏜️"}
            {tour.destination === "bali" && "🌴"}
          </span>
          <p className="text-xs text-white/80 mt-1 uppercase tracking-wider">{tour.destination}</p>
        </div>
        {/* Rating badge */}
        <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-black/50 text-white text-xs flex items-center gap-1">
          <span className="text-yellow-400">★</span>
          {tour.rating}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-base font-semibold text-chat-text leading-tight mb-1">{tour.title}</h3>

        <div className="flex items-center gap-3 text-xs text-chat-text-secondary mb-2">
          <span>{tour.duration}</span>
          <span>•</span>
          <span>{tour.groupSize}</span>
        </div>

        <p className="text-xs text-chat-muted mb-3">
          {nextDeparture
            ? `Next: ${formatDate(nextDeparture.date)} • ${tour.departureDates.length} dates`
            : `${tour.departureDates?.length || 0} dates available`
          }
        </p>

        {/* Highlights - show first 2 */}
        <div className="flex flex-wrap gap-1 mb-4">
          {tour.highlights.slice(0, 2).map((highlight, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded-full bg-chat-accent/10 text-chat-accent text-xs"
            >
              {highlight}
            </span>
          ))}
          {tour.highlights.length > 2 && (
            <span className="px-2 py-0.5 rounded-full bg-chat-elevated text-chat-muted text-xs">
              +{tour.highlights.length - 2}
            </span>
          )}
        </div>

        {/* Price & Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-chat-border/50">
          <div>
            <p className="text-lg font-bold text-chat-text">
              ${tour.price.toLocaleString()}
            </p>
            <p className="text-xs text-chat-muted">per person</p>
          </div>
          <button
            onClick={() => onViewDetails?.(tour)}
            className="px-4 py-2 rounded-lg bg-chat-elevated border border-chat-border text-sm text-chat-text hover:border-chat-accent/50 hover:bg-chat-accent/10 transition-all"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
