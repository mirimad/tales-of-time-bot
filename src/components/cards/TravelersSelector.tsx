"use client";

import { useState } from "react";

interface TravelersSelectorProps {
  onSelect: (count: number) => void;
  maxTravelers?: number;
}

export function TravelersSelector({ onSelect, maxTravelers = 10 }: TravelersSelectorProps) {
  const [count, setCount] = useState(1);

  const handleDecrement = () => {
    if (count > 1) setCount(count - 1);
  };

  const handleIncrement = () => {
    if (count < maxTravelers) setCount(count + 1);
  };

  const handleConfirm = () => {
    onSelect(count);
  };

  return (
    <div className="p-5 rounded-xl bg-chat-surface border border-chat-border max-w-sm">
      <h3 className="text-base font-semibold text-chat-text mb-4 flex items-center gap-2">
        <span className="text-xl">👥</span>
        How many travelers?
      </h3>

      <div className="flex items-center justify-center gap-6 mb-5">
        {/* Decrement button */}
        <button
          onClick={handleDecrement}
          disabled={count <= 1}
          className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${
            count <= 1
              ? "border-chat-border/30 text-chat-muted cursor-not-allowed"
              : "border-chat-accent text-chat-accent hover:bg-chat-accent/10"
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        </button>

        {/* Count display */}
        <div className="text-center">
          <div className="text-4xl font-bold text-chat-text">{count}</div>
          <div className="text-xs text-chat-text-secondary mt-1">
            {count === 1 ? "traveler" : "travelers"}
          </div>
        </div>

        {/* Increment button */}
        <button
          onClick={handleIncrement}
          disabled={count >= maxTravelers}
          className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${
            count >= maxTravelers
              ? "border-chat-border/30 text-chat-muted cursor-not-allowed"
              : "border-chat-accent text-chat-accent hover:bg-chat-accent/10"
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* Quick select buttons */}
      <div className="flex gap-2 mb-5">
        {[1, 2, 4, 6].map((num) => (
          <button
            key={num}
            onClick={() => setCount(num)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              count === num
                ? "bg-chat-accent text-white"
                : "bg-chat-elevated text-chat-text-secondary hover:text-chat-text"
            }`}
          >
            {num === 1 ? "Solo" : num === 2 ? "Couple" : `${num}`}
          </button>
        ))}
      </div>

      {/* Confirm button */}
      <button
        onClick={handleConfirm}
        className="w-full py-3 rounded-lg bg-gradient-to-r from-chat-accent to-chat-accent-glow text-white font-medium hover:shadow-lg hover:shadow-chat-accent/25 transition-all"
      >
        Continue with {count} {count === 1 ? "Traveler" : "Travelers"}
      </button>
    </div>
  );
}

