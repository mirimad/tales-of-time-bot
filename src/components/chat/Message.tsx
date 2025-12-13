"use client";

import { Message as MessageType, BookingDetails, Tour, Flight, Hotel, Activity, DepartureDate, DepartureCity } from "@/types/chat";
import { ToolResultRenderer } from "./ToolResultRenderer";

interface ToolResultHandlers {
  onBookTour?: (tour: Tour) => void;
  onSelectDate?: (tour: Tour, date: DepartureDate) => void;
  onSelectFlight?: (flight: Flight) => void;
  onSelectHotel?: (hotel: Hotel) => void;
  onSelectActivity?: (activity: Activity) => void;
  onSelectDepartureCity?: (city: DepartureCity) => void;
  onNoFlight?: () => void;
  onInitiateCheckout?: (booking: BookingDetails) => void;
  onProceedCustomTrip?: () => void;
  selectedFlight?: Flight;
  selectedHotel?: Hotel;
  selectedActivities?: Activity[];
  selectedDate?: DepartureDate;
  selectedDepartureCity?: DepartureCity;
}

interface MessageProps {
  message: MessageType;
  isLatest: boolean;
  toolResultHandlers: ToolResultHandlers;
}

// Tool result types that show interactive cards (hide text when these are present)
const CARD_RESULT_TYPES = ["tours", "tourDates", "flights", "hotels", "activities", "departureCities", "customPlan", "booking"];

export function Message({ message, isLatest, toolResultHandlers }: MessageProps) {
  const isBot = message.sender === "bot";

  // Check if message has tool results that show cards - if so, hide text
  const hasCardResults = message.toolResults?.some(r => CARD_RESULT_TYPES.includes(r.type)) ?? false;

  // Simple markdown-like parsing for bold text
  const parseContent = (content: string) => {
    const parts = content.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="font-semibold text-chat-text">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <div
      className={`flex ${isBot ? "justify-start" : "justify-end"} ${
        isLatest ? "animate-slide-up" : ""
      }`}
    >
      <div
        className={`flex gap-3 max-w-[90%] ${
          isBot ? "flex-row" : "flex-row-reverse"
        }`}
      >
        {/* Avatar */}
        <div className="flex-shrink-0 mt-1">
          {isBot ? (
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-chat-accent/20 to-chat-accent/10 border border-chat-accent/30 flex items-center justify-center">
              <span className="text-sm">✈️</span>
            </div>
          ) : (
            <div className="w-9 h-9 rounded-lg bg-chat-elevated border border-chat-border flex items-center justify-center">
              <svg
                className="w-4 h-4 text-chat-text-secondary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Message content */}
        <div className="flex flex-col gap-1 flex-1 min-w-0">
          {/* Loading state */}
          {message.isLoading ? (
            <div className="px-4 py-3 rounded-2xl bg-chat-surface border border-chat-border/50 rounded-tl-md">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-chat-accent animate-pulse" />
                <div className="w-2 h-2 rounded-full bg-chat-accent animate-pulse" style={{ animationDelay: "0.2s" }} />
                <div className="w-2 h-2 rounded-full bg-chat-accent animate-pulse" style={{ animationDelay: "0.4s" }} />
              </div>
            </div>
          ) : (
            <>
              {/* Text content - hide when card results are present */}
              {message.content && !hasCardResults && (
                <div
                  className={`px-4 py-3 rounded-2xl ${
                    isBot
                      ? "bg-chat-surface border border-chat-border/50 rounded-tl-md"
                      : "bg-gradient-to-r from-chat-accent to-chat-accent-glow text-white rounded-tr-md"
                  }`}
                >
                  <p
                    className={`text-[15px] leading-relaxed whitespace-pre-wrap ${
                      isBot ? "text-chat-text" : "text-white"
                    }`}
                  >
                    {isBot ? parseContent(message.content) : message.content}
                  </p>
                </div>
              )}

              {/* Tool Results */}
              {message.toolResults && message.toolResults.length > 0 && (
                <ToolResultRenderer
                  results={message.toolResults}
                  {...toolResultHandlers}
                />
              )}
            </>
          )}

          {/* Timestamp */}
          {!message.isLoading && (
            <span
              suppressHydrationWarning
              className={`text-xs text-chat-muted px-2 ${
                isBot ? "text-left" : "text-right"
              }`}
            >
              {formatTime(message.timestamp)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}
