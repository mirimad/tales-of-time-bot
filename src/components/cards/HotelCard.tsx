"use client";

import { Hotel } from "@/lib/tools";

interface HotelCardProps {
  hotel: Hotel;
  onSelect?: (hotel: Hotel) => void;
  selected?: boolean;
  nights?: number;
}

export function HotelCard({ hotel, onSelect, selected, nights = 1 }: HotelCardProps) {
  return (
    <div
      className={`w-full max-w-md rounded-xl overflow-hidden bg-chat-surface border transition-all cursor-pointer ${
        selected
          ? "border-chat-accent shadow-lg shadow-chat-accent/10"
          : "border-chat-border/50 hover:border-chat-border"
      }`}
      onClick={() => onSelect?.(hotel)}
    >
      {/* Image Placeholder */}
      <div className="h-28 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center relative">
        <div className="text-4xl">🏨</div>
        {/* Stars */}
        <div className="absolute top-3 left-3 flex gap-0.5">
          {Array.from({ length: hotel.stars }).map((_, i) => (
            <span key={i} className="text-yellow-400 text-xs">★</span>
          ))}
        </div>
        {/* Selection indicator */}
        {selected && (
          <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-chat-accent text-white flex items-center justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>

      <div className="p-4">
        {/* Hotel Name & Location */}
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-chat-text leading-tight">{hotel.name}</h3>
          <p className="text-sm text-chat-text-secondary flex items-center gap-1 mt-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {hotel.location}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-sm font-medium">
            {hotel.rating}
          </span>
          <span className="text-xs text-chat-muted">
            {hotel.reviewCount.toLocaleString()} reviews
          </span>
        </div>

        {/* Highlights */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {hotel.highlights.slice(0, 2).map((highlight, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded-full bg-chat-elevated text-chat-text-secondary text-xs"
            >
              {highlight}
            </span>
          ))}
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-4">
          {hotel.amenities.slice(0, 4).map((amenity, i) => (
            <span key={i} className="text-xs text-chat-muted flex items-center gap-1">
              <span className="text-chat-accent">•</span>
              {amenity}
            </span>
          ))}
        </div>

        {/* Room Type */}
        <p className="text-xs text-chat-text-secondary mb-3 px-2 py-1.5 rounded bg-chat-elevated">
          {hotel.roomType}
        </p>

        {/* Price */}
        <div className="flex items-center justify-between pt-3 border-t border-chat-border/50">
          <div>
            <p className="text-xs text-chat-muted">Per night</p>
            <p className="text-xl font-bold text-chat-text">
              ${hotel.pricePerNight}
            </p>
          </div>
          {nights > 1 && (
            <div className="text-right">
              <p className="text-xs text-chat-muted">{nights} nights total</p>
              <p className="text-sm font-semibold text-chat-accent">
                ${(hotel.pricePerNight * nights).toLocaleString()}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

