"use client";

import { Flight } from "@/lib/tools";

interface FlightCardProps {
  flight: Flight;
  onSelect?: (flight: Flight) => void;
  selected?: boolean;
}

export function FlightCard({ flight, onSelect, selected }: FlightCardProps) {
  return (
    <div
      className={`w-full max-w-md rounded-xl overflow-hidden bg-chat-surface border transition-all cursor-pointer ${
        selected
          ? "border-chat-accent shadow-lg shadow-chat-accent/10"
          : "border-chat-border/50 hover:border-chat-border"
      }`}
      onClick={() => onSelect?.(flight)}
    >
      <div className="p-4">
        {/* Airline Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-chat-elevated flex items-center justify-center text-lg font-bold text-chat-accent">
              {flight.airlineCode}
            </div>
            <div>
              <p className="text-sm font-medium text-chat-text">{flight.airline}</p>
              <p className="text-xs text-chat-muted">{flight.flightNumber}</p>
            </div>
          </div>
          {selected && (
            <div className="w-6 h-6 rounded-full bg-chat-accent text-white flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </div>

        {/* Flight Route */}
        <div className="flex items-center justify-between mb-4">
          {/* Departure */}
          <div className="text-center">
            <p className="text-2xl font-bold text-chat-text">{flight.departure.time}</p>
            <p className="text-sm font-medium text-chat-text-secondary">{flight.departure.code}</p>
            <p className="text-xs text-chat-muted">{flight.departure.city}</p>
          </div>

          {/* Flight Path */}
          <div className="flex-1 px-4">
            <div className="relative flex items-center justify-center">
              <div className="w-full h-px bg-chat-border" />
              <div className="absolute bg-chat-surface px-2">
                <svg className="w-5 h-5 text-chat-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
            <div className="text-center mt-1">
              <p className="text-xs text-chat-muted">{flight.duration}</p>
              <p className="text-xs text-chat-text-secondary">
                {flight.stops === 0 ? "Direct" : `${flight.stops} stop${flight.stops > 1 ? "s" : ""}`}
              </p>
            </div>
          </div>

          {/* Arrival */}
          <div className="text-center">
            <p className="text-2xl font-bold text-chat-text">{flight.arrival.time}</p>
            <p className="text-sm font-medium text-chat-text-secondary">{flight.arrival.code}</p>
            <p className="text-xs text-chat-muted">{flight.arrival.city}</p>
          </div>
        </div>

        {/* Stop Details */}
        {flight.stopDetails && (
          <p className="text-xs text-chat-muted text-center mb-3 px-2 py-1 rounded bg-chat-elevated">
            Via {flight.stopDetails}
          </p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-chat-border/50">
          <div className="flex items-center gap-3 text-xs text-chat-text-secondary">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              {flight.baggage}
            </span>
            {flight.seatsLeft && flight.seatsLeft < 10 && (
              <span className="text-red-400">{flight.seatsLeft} seats left</span>
            )}
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-chat-text">
              ${flight.price}
            </p>
            <p className="text-xs text-chat-muted capitalize">{flight.class}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

