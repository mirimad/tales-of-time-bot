"use client";

import { Tour, DepartureDate } from "@/lib/tools";

interface TourDateSelectorProps {
  tour: Tour;
  dates: DepartureDate[];
  onSelectDate: (date: DepartureDate) => void;
  selectedDate?: DepartureDate;
}

export function TourDateSelector({ tour, dates, onSelectDate, selectedDate }: TourDateSelectorProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl">
          {tour.destination === "egypt" && "🏛️"}
          {tour.destination === "jordan" && "🏜️"}
          {tour.destination === "bali" && "🌴"}
        </span>
        <div>
          <h3 className="font-semibold text-chat-text">{tour.title}</h3>
          <p className="text-sm text-chat-text-secondary">{tour.duration} • {tour.groupSize}</p>
        </div>
      </div>

      <p className="text-xs text-chat-muted uppercase tracking-wider">Select departure date:</p>

      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {dates.map((date) => (
          <button
            key={date.id}
            onClick={() => onSelectDate(date)}
            className={`flex-shrink-0 p-4 rounded-xl border transition-all min-w-[180px] text-left ${
              selectedDate?.id === date.id
                ? "bg-chat-accent/10 border-chat-accent"
                : "bg-chat-surface border-chat-border/50 hover:border-chat-accent/50"
            }`}
          >
            <p className="font-semibold text-chat-text">{formatDate(date.date)}</p>
            <p className="text-xs text-chat-text-secondary mt-1">
              to {formatDate(date.endDate)}
            </p>
            <div className="flex items-center justify-between mt-3">
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                date.spotsLeft <= 5
                  ? "bg-red-500/20 text-red-400"
                  : date.spotsLeft <= 10
                    ? "bg-yellow-500/20 text-yellow-400"
                    : "bg-emerald-500/20 text-emerald-400"
              }`}>
                {date.spotsLeft} spots left
              </span>
              {selectedDate?.id === date.id && (
                <svg className="w-5 h-5 text-chat-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

