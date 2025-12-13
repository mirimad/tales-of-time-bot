"use client";

import { Activity } from "@/lib/tools";

interface CustomPlanSuggestion {
  destination: string;
  days: number;
  suggestedActivities: Activity[];
  suggestedBudget: {
    flights: string;
    hotels: string;
    activities: string;
    total: string;
  };
}

interface CustomTripSummaryProps {
  plan: CustomPlanSuggestion;
  onProceed: () => void;
  onModify: () => void;
}

export function CustomTripSummary({ plan, onProceed, onModify }: CustomTripSummaryProps) {
  const destinationEmoji = {
    egypt: "🏛️",
    jordan: "🏜️",
    bali: "🌴",
  }[plan.destination] || "✈️";

  return (
    <div className="p-5 rounded-xl bg-chat-surface border border-chat-border/50 max-w-md">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">{destinationEmoji}</span>
        <div>
          <h3 className="font-semibold text-chat-text capitalize">
            {plan.days}-Day {plan.destination} Trip
          </h3>
          <p className="text-sm text-chat-text-secondary">Custom itinerary</p>
        </div>
      </div>

      {/* Budget Estimate */}
      <div className="p-3 rounded-lg bg-chat-elevated mb-4">
        <p className="text-xs text-chat-muted uppercase tracking-wider mb-2">Estimated Budget</p>
        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span className="text-chat-text-secondary">Flights</span>
            <span className="text-chat-text">{plan.suggestedBudget.flights}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-chat-text-secondary">Hotels ({plan.days} nights)</span>
            <span className="text-chat-text">{plan.suggestedBudget.hotels}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-chat-text-secondary">Activities</span>
            <span className="text-chat-text">{plan.suggestedBudget.activities}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-chat-border/50">
            <span className="font-semibold text-chat-text">Estimated Total</span>
            <span className="font-bold text-chat-accent">{plan.suggestedBudget.total}</span>
          </div>
        </div>
      </div>

      {/* Suggested Activities */}
      <div className="mb-4">
        <p className="text-xs text-chat-muted uppercase tracking-wider mb-2">
          Suggested Activities ({plan.suggestedActivities.length})
        </p>
        <div className="flex flex-wrap gap-1">
          {plan.suggestedActivities.slice(0, 4).map((activity) => (
            <span
              key={activity.id}
              className="px-2 py-1 rounded-full bg-chat-accent/10 text-chat-accent text-xs"
            >
              {activity.title}
            </span>
          ))}
          {plan.suggestedActivities.length > 4 && (
            <span className="px-2 py-1 rounded-full bg-chat-elevated text-chat-muted text-xs">
              +{plan.suggestedActivities.length - 4} more
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={onProceed}
          className="flex-1 py-2 rounded-lg bg-gradient-to-r from-chat-accent to-chat-accent-glow text-white text-sm font-medium hover:shadow-lg hover:shadow-chat-accent/25 transition-all"
        >
          Start Planning
        </button>
        <button
          onClick={onModify}
          className="px-4 py-2 rounded-lg bg-chat-elevated border border-chat-border text-sm text-chat-text-secondary hover:text-chat-text transition-all"
        >
          Modify
        </button>
      </div>
    </div>
  );
}

