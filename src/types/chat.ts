import { Tour, Flight, Hotel, Activity, BookingDetails, DepartureDate, DepartureCity } from "@/lib/tools";

export type ModelProvider = "openai" | "groq" | "deepseek";

export interface ToolResultMeta {
  destination?: string;
  isPreview?: boolean;
  moreAvailable?: { [key: string]: number };
  step?: string;
  tourId?: string;
  suggestedDays?: number;
  tripDays?: number;
}

export interface ToolResultData {
  type: "countries" | "tours" | "tourDates" | "tourLookup" | "flights" | "hotels" | "activities" | "departureCities" | "customPlan" | "booking" | "travelers" | "flyOutDate" | "error";
  data: unknown;
  meta?: ToolResultMeta;
}

export interface Message {
  id: string;
  content: string;
  sender: "user" | "bot";
  timestamp: Date;
  toolResults?: ToolResultData[];
  isLoading?: boolean;
}

export interface ChatState {
  messages: Message[];
  isTyping: boolean;
  selectedModel: ModelProvider;
}

// Trip selections for custom trips and booking
export interface TripSelections {
  selectedFlight?: Flight;
  selectedHotel?: Hotel;
  selectedActivities: Activity[];
  selectedDate?: DepartureDate;
  selectedDepartureCity?: DepartureCity;
  selectedTour?: Tour;
  travelers?: number;
  // Custom trip context
  customTripDestination?: string;
  customTripDays?: number;
  customTripFlyOutDate?: string; // ISO date string for custom trip departure
}

// Re-export types from tools
export type { Tour, Flight, Hotel, Activity, BookingDetails, DepartureDate, DepartureCity };
