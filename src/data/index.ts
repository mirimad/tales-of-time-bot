// Data loader - reads from JSON files (simulating database)
import countriesData from "./db/countries.json";
import toursData from "./db/tours.json";
import flightsData from "./db/flights.json";
import hotelsData from "./db/hotels.json";
import activitiesData from "./db/activities.json";

// Types
export interface Country {
  code: string;
  name: string;
  emoji: string;
  description: string;
  highlights: string[];
}

export interface DepartureDate {
  id: string;
  date: string;
  endDate: string;
  spotsLeft: number;
}

export interface Tour {
  id: string;
  title: string;
  destination: string;
  duration: string;
  durationDays: number;
  price: number;
  currency: string;
  highlights: string[];
  departureDates: DepartureDate[];
  itinerary: { day: number; title: string; description: string }[];
  included: string[];
  groupSize: string;
  rating: number;
  departureCity: string;
  departureAirport: string;
}

export interface DepartureCity {
  code: string;
  city: string;
  country: string;
  countryCode: string;
}

export interface Flight {
  id: string;
  airline: string;
  airlineCode: string;
  flightNumber: string;
  departure: { city: string; code: string; time: string };
  arrival: { city: string; code: string; time: string };
  duration: string;
  stops: number;
  stopDetails?: string;
  price: number;
  class: string;
  seatsLeft?: number;
  baggage: string;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  stars: number;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  amenities: string[];
  highlights: string[];
  roomType: string;
}

export interface Activity {
  id: string;
  title: string;
  category: string;
  duration: string;
  price: number;
  rating: number;
  reviewCount: number;
  description: string;
  highlights: string[];
  included: string[];
}

// Data accessors
export function getCountries(): Country[] {
  return countriesData.countries;
}

export function getCountryByCode(code: string): Country | undefined {
  return countriesData.countries.find(c => c.code === code.toLowerCase());
}

export function getSupportedDestinations(): string[] {
  return countriesData.countries.map(c => c.name);
}

// Tours
export function getAllTours(): Tour[] {
  return toursData.tours as Tour[];
}

export function getToursByDestination(destination: string): Tour[] {
  return (toursData.tours as Tour[]).filter(t => t.destination === destination.toLowerCase());
}

export function getTourById(id: string): Tour | undefined {
  return (toursData.tours as Tour[]).find(t => t.id === id);
}

export function getOneTourPerDestination(): Tour[] {
  const destinations = ["egypt", "jordan", "bali"];
  return destinations.map(dest => {
    const tours = getToursByDestination(dest);
    return tours[0];
  }).filter(Boolean) as Tour[];
}

export function getTourCountByDestination(destination: string): number {
  return getToursByDestination(destination).length;
}

// Filter tours by date range
export function getToursByDateRange(
  startDate: Date,
  endDate: Date,
  destination?: string
): Tour[] {
  let tours = destination ? getToursByDestination(destination) : getAllTours();

  return tours.filter(tour => {
    return tour.departureDates.some(dd => {
      const depDate = new Date(dd.date);
      return depDate >= startDate && depDate <= endDate;
    });
  });
}

// Get tours departing in next X days
export function getToursInNextDays(days: number, destination?: string): Tour[] {
  const now = new Date();
  const endDate = new Date();
  endDate.setDate(now.getDate() + days);
  return getToursByDateRange(now, endDate, destination);
}

// Get tours in a specific month
export function getToursByMonth(month: number, year: number, destination?: string): Tour[] {
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0); // Last day of month
  return getToursByDateRange(startDate, endDate, destination);
}

// Get departure cities
export function getDepartureCities(): DepartureCity[] {
  return toursData.departureCities;
}

// Destination airport codes
const DESTINATION_AIRPORTS: Record<string, string> = {
  egypt: "CAI",
  jordan: "AMM",
  bali: "DPS",
};

// Flights
export function getFlightsByRoute(fromCode: string, toCode: string): Flight[] {
  const routeKey = `${fromCode}-${toCode}`;
  const routes = (flightsData as { routes: Record<string, Flight[]> }).routes;
  return routes[routeKey] || [];
}

export function getFlightsForRoute(departureCity: string, destination: string): Flight[] {
  const toCode = DESTINATION_AIRPORTS[destination.toLowerCase()];
  if (!toCode) return [];
  return getFlightsByRoute(departureCity, toCode);
}

export function getFlightsByDestination(destination: string): Flight[] {
  // Get all flights to a destination from all departure cities
  const toCode = DESTINATION_AIRPORTS[destination.toLowerCase()];
  if (!toCode) return [];

  const routes = (flightsData as { routes: Record<string, Flight[]> }).routes;
  const allFlights: Flight[] = [];

  Object.keys(routes).forEach(routeKey => {
    if (routeKey.endsWith(`-${toCode}`)) {
      allFlights.push(...routes[routeKey]);
    }
  });

  return allFlights;
}

export function getAirlines() {
  return flightsData.airlines;
}

// Hotels
export function getHotelsByDestination(destination: string): Hotel[] {
  const dest = destination.toLowerCase() as keyof typeof hotelsData.hotels;
  return hotelsData.hotels[dest] || [];
}

// Activities
export function getActivitiesByDestination(destination: string): Activity[] {
  const dest = destination.toLowerCase() as keyof typeof activitiesData.activities;
  return activitiesData.activities[dest] || [];
}

export function getActivityCategories() {
  return activitiesData.categories;
}

// Suggested activities based on duration
export function getSuggestedActivities(destination: string, days: number): Activity[] {
  const activities = getActivitiesByDestination(destination);
  // Suggest 1-2 activities per day
  const suggestedCount = Math.min(days * 1.5, activities.length);
  return activities.slice(0, Math.ceil(suggestedCount));
}
