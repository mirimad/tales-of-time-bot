"use client";

import { useState } from "react";
import { DepartureCity } from "@/lib/tools";

interface DepartureCitySelectorProps {
  cities: DepartureCity[];
  onSelectCity: (city: DepartureCity) => void;
  onNoFlight: () => void;
  selectedCity?: DepartureCity;
}

// Country metadata
const COUNTRY_INFO: Record<string, { name: string; emoji: string }> = {
  AE: { name: "UAE", emoji: "🇦🇪" },
  IN: { name: "India", emoji: "🇮🇳" },
  PK: { name: "Pakistan", emoji: "🇵🇰" },
};

export function DepartureCitySelector({
  cities,
  onSelectCity,
  onNoFlight,
  selectedCity
}: DepartureCitySelectorProps) {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  // Group cities by country
  const countryCodes = Array.from(new Set(cities.map(c => c.countryCode)));
  const citiesByCountry = cities.reduce((acc, city) => {
    if (!acc[city.countryCode]) acc[city.countryCode] = [];
    acc[city.countryCode].push(city);
    return acc;
  }, {} as Record<string, DepartureCity[]>);

  // If country is selected, show cities
  if (selectedCountry) {
    const countryCities = citiesByCountry[selectedCountry] || [];
    const countryInfo = COUNTRY_INFO[selectedCountry];

    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedCountry(null)}
            className="p-1 rounded hover:bg-chat-elevated transition-colors"
          >
            <svg className="w-4 h-4 text-chat-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <span className="text-lg">{countryInfo?.emoji}</span>
          <p className="text-sm text-chat-text-secondary">
            Select city in {countryInfo?.name || selectedCountry}
          </p>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
          {countryCities.map((city) => (
            <button
              key={city.code}
              onClick={() => onSelectCity(city)}
              className={`flex-shrink-0 p-4 rounded-xl border transition-all min-w-[140px] text-left ${
                selectedCity?.code === city.code
                  ? "bg-chat-accent/10 border-chat-accent"
                  : "bg-chat-surface border-chat-border/50 hover:border-chat-accent/50"
              }`}
            >
              <p className="font-semibold text-chat-text">{city.city}</p>
              <p className="text-xs text-chat-muted mt-1">{city.code}</p>
              {selectedCity?.code === city.code && (
                <svg className="w-5 h-5 text-chat-accent mt-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
          ))}
        </div>

        <button
          onClick={onNoFlight}
          className="px-4 py-2 rounded-lg bg-chat-elevated border border-chat-border text-sm text-chat-text-secondary hover:text-chat-text hover:border-chat-accent/50 transition-all"
        >
          I'll arrange my own flight
        </button>
      </div>
    );
  }

  // Show country selection
  return (
    <div className="space-y-3">
      <p className="text-xs text-chat-muted uppercase tracking-wider">Where are you flying from?</p>

      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {countryCodes.map((countryCode) => {
          const countryInfo = COUNTRY_INFO[countryCode];
          const citiesInCountry = citiesByCountry[countryCode];

          return (
            <button
              key={countryCode}
              onClick={() => setSelectedCountry(countryCode)}
              className="flex-shrink-0 p-4 rounded-xl border bg-chat-surface border-chat-border/50 hover:border-chat-accent/50 transition-all min-w-[140px] text-left"
            >
              <span className="text-3xl">{countryInfo?.emoji || "🌍"}</span>
              <p className="font-semibold text-chat-text mt-2">{countryInfo?.name || countryCode}</p>
              <p className="text-xs text-chat-muted mt-1">
                {citiesInCountry.length} {citiesInCountry.length === 1 ? "city" : "cities"}
              </p>
            </button>
          );
        })}
      </div>

      <button
        onClick={onNoFlight}
        className="px-4 py-2 rounded-lg bg-chat-elevated border border-chat-border text-sm text-chat-text-secondary hover:text-chat-text hover:border-chat-accent/50 transition-all"
      >
        I'll arrange my own flight
      </button>
    </div>
  );
}
