"use client";

import { useEffect, useRef } from "react";
import { Message as MessageType, BookingDetails, Tour, Flight, Hotel, Activity, DepartureDate, DepartureCity } from "@/types/chat";
import { Message } from "./Message";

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

interface MessageListProps {
  messages: MessageType[];
  toolResultHandlers: ToolResultHandlers;
}

export function MessageList({ messages, toolResultHandlers }: MessageListProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-auto px-6 py-6 space-y-1 scroll-smooth"
    >
      {/* Welcome decoration */}
      {messages.length === 1 && (
        <div className="text-center mb-6 animate-fade-in">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-chat-elevated/50 border border-chat-border/30">
            <span className="text-chat-accent">🌍</span>
            <span className="text-sm text-chat-text-secondary">
              Start planning your dream trip
            </span>
            <span className="text-chat-accent">✨</span>
          </div>

          {/* Quick action buttons */}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <QuickActionButton
              emoji="🏛️"
              label="Tours for Egypt"
              prompt="Show me group tours for Egypt"
            />
            <QuickActionButton
              emoji="🏜️"
              label="Tours for Jordan"
              prompt="Show me group tours for Jordan"
            />
            <QuickActionButton
              emoji="🌴"
              label="Tours for Bali"
              prompt="Show me group tours for Bali"
            />
            <QuickActionButton
              emoji="📅"
              label="Tours in next 30 days"
              prompt="Show me tours departing in the next 30 days"
            />
          </div>
        </div>
      )}

      {/* Messages */}
      {messages.map((message, index) => (
        <Message
          key={message.id}
          message={message}
          isLatest={index === messages.length - 1}
          toolResultHandlers={toolResultHandlers}
        />
      ))}
    </div>
  );
}

// Quick action button component
function QuickActionButton({
  emoji,
  label,
  prompt,
}: {
  emoji: string;
  label: string;
  prompt: string;
}) {
  const handleClick = () => {
    // Find the input and trigger send
    const input = document.querySelector("textarea") as HTMLTextAreaElement;
    if (input) {
      // Set the value and trigger input event
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
        window.HTMLTextAreaElement.prototype,
        "value"
      )?.set;
      nativeInputValueSetter?.call(input, prompt);

      // Trigger input event
      const inputEvent = new Event("input", { bubbles: true });
      input.dispatchEvent(inputEvent);

      // Trigger form submit or click send button
      const form = input.closest("form");
      if (form) {
        form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
      } else {
        // Find and click the send button
        const sendButton = document.querySelector('button[aria-label="Send message"]');
        if (sendButton) {
          (sendButton as HTMLButtonElement).click();
        }
      }
    }
  };

  return (
    <button
      onClick={handleClick}
      className="px-3 py-2 rounded-lg bg-chat-surface border border-chat-border/50 text-sm text-chat-text-secondary hover:text-chat-text hover:border-chat-accent/50 transition-all flex items-center gap-2"
    >
      <span>{emoji}</span>
      <span>{label}</span>
    </button>
  );
}
