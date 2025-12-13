"use client";

import { Activity } from "@/lib/tools";

interface ActivityCardProps {
  activity: Activity;
  onSelect?: (activity: Activity) => void;
  selected?: boolean;
}

const categoryIcons: Record<string, string> = {
  adventure: "🏔️",
  culture: "🏛️",
  nature: "🌿",
  relaxation: "🧘",
  food: "🍽️",
};

const categoryColors: Record<string, string> = {
  adventure: "from-orange-500/20 to-red-500/20",
  culture: "from-purple-500/20 to-blue-500/20",
  nature: "from-green-500/20 to-emerald-500/20",
  relaxation: "from-pink-500/20 to-purple-500/20",
  food: "from-amber-500/20 to-orange-500/20",
};

export function ActivityCard({ activity, onSelect, selected }: ActivityCardProps) {
  return (
    <div
      className={`w-full max-w-sm rounded-xl overflow-hidden bg-chat-surface border transition-all cursor-pointer ${
        selected
          ? "border-chat-accent shadow-lg shadow-chat-accent/10"
          : "border-chat-border/50 hover:border-chat-border"
      }`}
      onClick={() => onSelect?.(activity)}
    >
      {/* Header */}
      <div className={`h-20 bg-gradient-to-br ${categoryColors[activity.category]} flex items-center justify-center relative`}>
        <span className="text-3xl">{categoryIcons[activity.category]}</span>
        {/* Category badge */}
        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/30 text-white text-xs capitalize">
          {activity.category}
        </div>
        {/* Rating */}
        <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/30 text-white text-xs flex items-center gap-1">
          <span className="text-yellow-400">★</span>
          {activity.rating}
        </div>
        {/* Selection indicator */}
        {selected && (
          <div className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-chat-accent text-white flex items-center justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>

      <div className="p-3">
        {/* Title */}
        <h3 className="text-base font-semibold text-chat-text leading-tight mb-1">{activity.title}</h3>

        {/* Duration & Reviews */}
        <div className="flex items-center gap-3 text-xs text-chat-text-secondary mb-2">
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {activity.duration}
          </span>
          <span>({activity.reviewCount.toLocaleString()} reviews)</span>
        </div>

        {/* Description */}
        <p className="text-xs text-chat-muted line-clamp-2 mb-3">{activity.description}</p>

        {/* Highlights */}
        <div className="flex flex-wrap gap-1 mb-3">
          {activity.highlights.slice(0, 2).map((highlight, i) => (
            <span
              key={i}
              className="px-1.5 py-0.5 rounded bg-chat-elevated text-chat-text-secondary text-xs"
            >
              {highlight}
            </span>
          ))}
        </div>

        {/* Price */}
        <div className="flex items-center justify-between pt-2 border-t border-chat-border/50">
          <p className="text-lg font-bold text-chat-text">
            ${activity.price}
            <span className="text-xs font-normal text-chat-muted">/person</span>
          </p>
          <button
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              selected
                ? "bg-chat-accent text-white"
                : "bg-chat-elevated text-chat-text-secondary hover:bg-chat-accent hover:text-white"
            }`}
            onClick={(e) => {
              e.stopPropagation();
              onSelect?.(activity);
            }}
          >
            {selected ? "Selected" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

