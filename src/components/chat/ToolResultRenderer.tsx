"use client";

import { useState } from "react";
import { Tour, Flight, Hotel, Activity, BookingDetails, DepartureDate, DepartureCity } from "@/lib/tools";
import { TourCard } from "@/components/cards/TourCard";
import { TourDetailModal } from "@/components/cards/TourDetailModal";
import { TourDateSelector } from "@/components/cards/TourDateSelector";
import { DepartureCitySelector } from "@/components/cards/DepartureCitySelector";
import { CustomTripSummary } from "@/components/cards/CustomTripSummary";
import { FlightCard } from "@/components/cards/FlightCard";
import { HotelCard } from "@/components/cards/HotelCard";
import { ActivityCard } from "@/components/cards/ActivityCard";
import { TravelersSelector } from "@/components/cards/TravelersSelector";
import { FlyOutDatePicker } from "@/components/cards/FlyOutDatePicker";

interface ToolResultMeta {
  destination?: string;
  isPreview?: boolean;
  moreAvailable?: { [key: string]: number };
  step?: string;
  tourId?: string;
  suggestedDays?: number;
  tripDays?: number;
  maxTravelers?: number;
}

interface ToolResult {
  type: "countries" | "tours" | "tourDates" | "tourLookup" | "flights" | "hotels" | "activities" | "departureCities" | "customPlan" | "booking" | "travelers" | "flyOutDate" | "error";
  data: unknown;
  meta?: ToolResultMeta;
}

interface Country {
  code: string;
  name: string;
  emoji: string;
  description: string;
  highlights: string[];
}

interface TourDatesData {
  tour: Tour;
  dates: DepartureDate[];
}

interface FlightsForTourData {
  flights: Flight[];
  cities: DepartureCity[];
  tour: Tour;
}

interface CustomPlanData {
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

interface FlyOutDateData {
  destination: string;
  days: number;
}

interface ToolResultRendererProps {
  results: ToolResult[];
  onBookTour?: (tour: Tour) => void;
  onSelectDate?: (tour: Tour, date: DepartureDate) => void;
  onSelectFlight?: (flight: Flight) => void;
  onSelectHotel?: (hotel: Hotel) => void;
  onSelectActivity?: (activity: Activity) => void;
  onSelectDepartureCity?: (city: DepartureCity) => void;
  onSelectTravelers?: (count: number) => void;
  onSelectFlyOutDate?: (date: string) => void;
  onNoFlight?: () => void;
  onInitiateCheckout?: (booking: BookingDetails) => void;
  onProceedCustomTrip?: () => void;
  onDoneSelectingActivities?: () => void;
  selectedFlight?: Flight;
  selectedHotel?: Hotel;
  selectedActivities?: Activity[];
  selectedDate?: DepartureDate;
  selectedDepartureCity?: DepartureCity;
  selectedFlyOutDate?: string;
}

export function ToolResultRenderer({
  results,
  onBookTour,
  onSelectDate,
  onSelectFlight,
  onSelectHotel,
  onSelectActivity,
  onSelectDepartureCity,
  onSelectTravelers,
  onSelectFlyOutDate,
  onNoFlight,
  onInitiateCheckout,
  onProceedCustomTrip,
  onDoneSelectingActivities,
  selectedFlight,
  selectedHotel,
  selectedActivities = [],
  selectedDate,
  selectedDepartureCity,
  selectedFlyOutDate,
}: ToolResultRendererProps) {
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);

  return (
    <>
      <div className="space-y-4 mt-3">
        {results.map((result, index) => (
          <div key={index}>
            {result.type === "countries" && (
              <CountriesResult countries={result.data as Country[]} />
            )}
            {result.type === "tours" && (
              <ToursResult
                tours={result.data as Tour[]}
                meta={result.meta}
                onViewDetails={setSelectedTour}
                onBookTour={onBookTour}
              />
            )}
            {result.type === "tourDates" && (
              <TourDatesResult
                data={result.data as TourDatesData}
                onSelectDate={onSelectDate}
                selectedDate={selectedDate}
              />
            )}
            {result.type === "flights" && (
              <FlightsResult
                data={result.data}
                meta={result.meta}
                onSelectFlight={onSelectFlight}
                onSelectDepartureCity={onSelectDepartureCity}
                onNoFlight={onNoFlight}
                selectedFlight={selectedFlight}
                selectedDepartureCity={selectedDepartureCity}
              />
            )}
            {result.type === "departureCities" && (
              <DepartureCitiesResult
                cities={result.data as DepartureCity[]}
                onSelectCity={onSelectDepartureCity}
                onNoFlight={onNoFlight}
                selectedCity={selectedDepartureCity}
              />
            )}
            {result.type === "hotels" && (
              <HotelsResult
                hotels={result.data as Hotel[]}
                onSelectHotel={onSelectHotel}
                selectedHotel={selectedHotel}
              />
            )}
            {result.type === "activities" && (
              <ActivitiesResult
                activities={result.data as Activity[]}
                onSelectActivity={onSelectActivity}
                selectedActivities={selectedActivities}
                onDone={onDoneSelectingActivities}
              />
            )}
            {result.type === "customPlan" && (
              <CustomPlanResult
                plan={result.data as CustomPlanData}
                onProceed={onProceedCustomTrip}
              />
            )}
            {result.type === "travelers" && (
              <TravelersSelector
                onSelect={(count) => onSelectTravelers?.(count)}
                maxTravelers={result.meta?.maxTravelers || 10}
              />
            )}
            {result.type === "flyOutDate" && (
              <FlyOutDateResult
                data={result.data as FlyOutDateData}
                meta={result.meta}
                onSelectDate={onSelectFlyOutDate}
                selectedDate={selectedFlyOutDate}
              />
            )}
            {result.type === "booking" && (
              <BookingResult
                booking={result.data as BookingDetails}
                onCheckout={onInitiateCheckout}
              />
            )}
          </div>
        ))}
      </div>

      {/* Tour Detail Modal */}
      <TourDetailModal
        tour={selectedTour}
        isOpen={!!selectedTour}
        onClose={() => setSelectedTour(null)}
        onBook={(tour) => onBookTour?.(tour)}
      />
    </>
  );
}

// Countries result
function CountriesResult({ countries }: { countries: Country[] }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
      {countries.map((country) => (
        <div
          key={country.code}
          className="flex-shrink-0 w-48 p-4 rounded-xl bg-chat-surface border border-chat-border/50"
        >
          <div className="text-3xl mb-2">{country.emoji}</div>
          <h3 className="font-semibold text-chat-text">{country.name}</h3>
          <p className="text-xs text-chat-text-secondary mt-1">{country.description}</p>
        </div>
      ))}
    </div>
  );
}

// Tours result - horizontal scroll
function ToursResult({
  tours,
  meta,
  onViewDetails,
  onBookTour,
}: {
  tours: Tour[];
  meta?: ToolResultMeta;
  onViewDetails?: (tour: Tour) => void;
  onBookTour?: (tour: Tour) => void;
}) {
  if (tours.length === 0) {
    return (
      <div className="p-4 rounded-lg bg-chat-elevated border border-chat-border/50 text-chat-text-secondary text-sm">
        No tours found for this criteria.
      </div>
    );
  }

  // Preview mode (showing samples from all destinations)
  if (meta?.isPreview) {
    return (
      <div className="space-y-3">
        <p className="text-xs text-chat-muted">Sample tours from each destination:</p>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
          {tours.map((tour) => (
            <div key={tour.id} className="flex-shrink-0 w-72">
              <TourCard tour={tour} onViewDetails={onViewDetails} onBook={onBookTour} />
            </div>
          ))}
        </div>
        {meta.moreAvailable && Object.keys(meta.moreAvailable).length > 0 && (
          <p className="text-xs text-chat-accent">
            More available: {Object.entries(meta.moreAvailable).map(([dest, count]) => (
              <span key={dest} className="mr-2">
                {dest.charAt(0).toUpperCase() + dest.slice(1)} (+{count})
              </span>
            ))}
          </p>
        )}
      </div>
    );
  }

  // Specific destination - horizontal scrollable grid
  return (
    <div className="space-y-3">
      {meta?.destination && (
        <p className="text-xs text-chat-muted capitalize">
          {tours.length} tour{tours.length > 1 ? "s" : ""} in {meta.destination}
        </p>
      )}
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
        {tours.map((tour) => (
          <div key={tour.id} className="flex-shrink-0 w-72">
            <TourCard tour={tour} onViewDetails={onViewDetails} onBook={onBookTour} />
          </div>
        ))}
      </div>
    </div>
  );
}

// Tour dates selection
function TourDatesResult({
  data,
  onSelectDate,
  selectedDate,
}: {
  data: TourDatesData;
  onSelectDate?: (tour: Tour, date: DepartureDate) => void;
  selectedDate?: DepartureDate;
}) {
  return (
    <TourDateSelector
      tour={data.tour}
      dates={data.dates}
      onSelectDate={(date) => onSelectDate?.(data.tour, date)}
      selectedDate={selectedDate}
    />
  );
}

// Flights result - can be simple array or with cities for tour booking
function FlightsResult({
  data,
  meta,
  onSelectFlight,
  onSelectDepartureCity,
  onNoFlight,
  selectedFlight,
  selectedDepartureCity,
}: {
  data: unknown;
  meta?: ToolResultMeta;
  onSelectFlight?: (flight: Flight) => void;
  onSelectDepartureCity?: (city: DepartureCity) => void;
  onNoFlight?: () => void;
  selectedFlight?: Flight;
  selectedDepartureCity?: DepartureCity;
}) {
  // Check if this is flights for a tour (with cities)
  if (meta?.step === "select_flight" && typeof data === "object" && data !== null && "cities" in data) {
    const flightsData = data as FlightsForTourData;

    return (
      <div className="space-y-4">
        {/* First, show departure city selector */}
        <DepartureCitySelector
          cities={flightsData.cities}
          onSelectCity={(city) => onSelectDepartureCity?.(city)}
          onNoFlight={() => onNoFlight?.()}
          selectedCity={selectedDepartureCity}
        />

        {/* Then show flights if city selected */}
        {selectedDepartureCity && flightsData.flights.length > 0 && (
          <div className="space-y-3">
            <p className="text-xs text-chat-muted">Available flights:</p>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
              {flightsData.flights.map((flight) => (
                <div key={flight.id} className="flex-shrink-0 w-80">
                  <FlightCard
                    flight={flight}
                    onSelect={onSelectFlight}
                    selected={selectedFlight?.id === flight.id}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Simple flights array
  const flights = data as Flight[];

  if (flights.length === 0) {
    return (
      <div className="p-4 rounded-lg bg-chat-elevated border border-chat-border/50 text-chat-text-secondary text-sm">
        No flights available.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-chat-muted">Select a flight:</p>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
        {flights.map((flight) => (
          <div key={flight.id} className="flex-shrink-0 w-80">
            <FlightCard
              flight={flight}
              onSelect={onSelectFlight}
              selected={selectedFlight?.id === flight.id}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// Departure cities result
function DepartureCitiesResult({
  cities,
  onSelectCity,
  onNoFlight,
  selectedCity,
}: {
  cities: DepartureCity[];
  onSelectCity?: (city: DepartureCity) => void;
  onNoFlight?: () => void;
  selectedCity?: DepartureCity;
}) {
  return (
    <DepartureCitySelector
      cities={cities}
      onSelectCity={(city) => onSelectCity?.(city)}
      onNoFlight={() => onNoFlight?.()}
      selectedCity={selectedCity}
    />
  );
}

// Hotels result - horizontal scroll
function HotelsResult({
  hotels,
  onSelectHotel,
  selectedHotel,
}: {
  hotels: Hotel[];
  onSelectHotel?: (hotel: Hotel) => void;
  selectedHotel?: Hotel;
}) {
  if (hotels.length === 0) {
    return (
      <div className="p-4 rounded-lg bg-chat-elevated border border-chat-border/50 text-chat-text-secondary text-sm">
        No hotels available.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-chat-muted">Select a hotel:</p>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
        {hotels.map((hotel) => (
          <div key={hotel.id} className="flex-shrink-0 w-80">
            <HotelCard
              hotel={hotel}
              onSelect={onSelectHotel}
              selected={selectedHotel?.id === hotel.id}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// Activities result - horizontal scroll with done button
function ActivitiesResult({
  activities,
  onSelectActivity,
  selectedActivities,
  onDone,
}: {
  activities: Activity[];
  onSelectActivity?: (activity: Activity) => void;
  selectedActivities: Activity[];
  onDone?: () => void;
}) {
  if (activities.length === 0) {
    return (
      <div className="p-4 rounded-lg bg-chat-elevated border border-chat-border/50 text-chat-text-secondary text-sm">
        No activities available.
      </div>
    );
  }

  const totalPrice = selectedActivities.reduce((sum, a) => sum + a.price, 0);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs text-chat-muted">
          Select activities ({selectedActivities.length} selected{selectedActivities.length > 0 && ` • $${totalPrice}`}):
        </p>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {activities.map((activity) => (
          <div key={activity.id} className="flex-shrink-0 w-72">
            <ActivityCard
              activity={activity}
              onSelect={onSelectActivity}
              selected={selectedActivities.some((a) => a.id === activity.id)}
            />
          </div>
        ))}
      </div>
      {/* Done button */}
      <div className="flex gap-2 pt-2">
        <button
          onClick={() => onDone?.()}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-chat-accent to-chat-accent-glow text-white text-sm font-medium hover:shadow-lg hover:shadow-chat-accent/25 transition-all"
        >
          {selectedActivities.length > 0 ? `Done (${selectedActivities.length} selected)` : "Skip activities"}
        </button>
      </div>
    </div>
  );
}

// Custom plan suggestion
function CustomPlanResult({
  plan,
  onProceed,
}: {
  plan: CustomPlanData;
  onProceed?: () => void;
}) {
  return (
    <CustomTripSummary
      plan={plan}
      onProceed={() => onProceed?.()}
      onModify={() => {}}
    />
  );
}

// Fly-out date picker for custom trips
function FlyOutDateResult({
  data,
  meta,
  onSelectDate,
  selectedDate,
}: {
  data: FlyOutDateData;
  meta?: ToolResultMeta;
  onSelectDate?: (date: string) => void;
  selectedDate?: string;
}) {
  return (
    <FlyOutDatePicker
      onSelectDate={(date) => onSelectDate?.(date)}
      selectedDate={selectedDate}
      tripDays={meta?.tripDays || data.days}
      destination={meta?.destination || data.destination}
    />
  );
}

// Booking result - detailed card
function BookingResult({
  booking,
  onCheckout,
}: {
  booking: BookingDetails;
  onCheckout?: (booking: BookingDetails) => void;
}) {
  const destinationEmoji: Record<string, string> = {
    egypt: "🏛️",
    jordan: "🏜️",
    bali: "🌴",
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      weekday: "short", month: "short", day: "numeric"
    });
  };

  // Extract items from booking
  const tourItem = booking.items.find(item => item.type === "tour");
  const flightItem = booking.items.find(item => item.type === "flight");
  const hotelItem = booking.items.find(item => item.type === "hotel");
  const activityItems = booking.items.filter(item => item.type === "activity");

  const isCustomTrip = booking.bookingType === "custom";

  return (
    <div className="p-5 rounded-xl bg-chat-surface border border-chat-border max-w-md">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 flex items-center justify-center">
          <span className="text-xl">✅</span>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-chat-text">Ready to Book</h3>
          {isCustomTrip && booking.destination && (
            <p className="text-xs text-chat-text-secondary capitalize flex items-center gap-1">
              <span>{destinationEmoji[booking.destination] || "✈️"}</span>
              Custom {booking.destination} Trip
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2.5 mb-4">
        {/* Tour info (for tour bookings) */}
        {tourItem && (
          <div className="flex items-start gap-3 p-3 rounded-lg bg-chat-elevated/50 border border-chat-border/30">
            <span className="text-2xl">{destinationEmoji[booking.destination || ""] || "✈️"}</span>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-chat-text truncate">{tourItem.name}</h4>
              {booking.duration && (
                <p className="text-xs text-chat-text-secondary">{booking.duration}</p>
              )}
              {booking.departureDate && (
                <p className="text-xs text-chat-accent mt-1">
                  {formatDate(booking.departureDate)} {booking.returnDate && `→ ${formatDate(booking.returnDate)}`}
                </p>
              )}
            </div>
            <span className="text-sm font-bold text-chat-text">${tourItem.price.toLocaleString()}</span>
          </div>
        )}

        {/* Flight info */}
        {flightItem && (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-chat-elevated/50 border border-chat-border/30">
            <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-chat-text">{flightItem.name}</p>
              {booking.departureCity && (
                <p className="text-xs text-chat-text-secondary">
                  From {booking.departureCity}
                </p>
              )}
            </div>
            <span className="text-sm font-medium text-chat-text">${flightItem.price.toLocaleString()}</span>
          </div>
        )}

        {/* No flight selected */}
        {!flightItem && booking.departureCity && (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-chat-elevated/50 border border-chat-border/30">
            <div className="w-9 h-9 rounded-lg bg-gray-500/10 flex items-center justify-center">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm text-chat-text-secondary">Own flight arrangements</p>
              <p className="text-xs text-chat-muted">From {booking.departureCity}</p>
            </div>
          </div>
        )}

        {/* Hotel info (for custom trips) */}
        {hotelItem && (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-chat-elevated/50 border border-chat-border/30">
            <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-chat-text truncate">{hotelItem.name}</p>
              <p className="text-xs text-chat-text-secondary">Accommodation</p>
            </div>
            <span className="text-sm font-medium text-chat-text">${hotelItem.price.toLocaleString()}</span>
          </div>
        )}

        {/* Activities (for custom trips) */}
        {activityItems.length > 0 && (
          <div className="p-3 rounded-lg bg-chat-elevated/50 border border-chat-border/30">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-sm text-chat-text">Activities ({activityItems.length})</p>
              </div>
              <span className="text-sm font-medium text-chat-text">
                ${activityItems.reduce((sum, a) => sum + a.price, 0).toLocaleString()}
              </span>
            </div>
            <div className="ml-12 flex flex-wrap gap-1.5">
              {activityItems.map((activity, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300 text-xs"
                >
                  {activity.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Travelers count */}
        {booking.travelers && booking.travelers > 1 && (
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-chat-elevated/30">
            <div className="w-6 h-6 rounded-lg bg-chat-accent/10 flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-chat-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <p className="text-xs text-chat-text-secondary flex-1">
              {booking.travelers} travelers
            </p>
          </div>
        )}

        {/* Total */}
        <div className="pt-3 mt-1 border-t border-chat-border/50 flex justify-between items-center">
          <span className="font-semibold text-chat-text">Total</span>
          <span className="text-2xl font-bold text-chat-accent">
            ${booking.totalPrice.toLocaleString()}
          </span>
        </div>
      </div>

      <button
        onClick={() => onCheckout?.(booking)}
        className="w-full py-3 rounded-lg bg-gradient-to-r from-chat-accent to-chat-accent-glow text-white font-medium hover:shadow-lg hover:shadow-chat-accent/25 transition-all"
      >
        Checkout
      </button>
    </div>
  );
}
