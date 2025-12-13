import {
  getCountries,
  getAllTours,
  getToursByDestination,
  getOneTourPerDestination,
  getTourCountByDestination,
  getTourById,
  getToursInNextDays,
  getToursByMonth,
  getDepartureCities,
  getFlightsByDestination,
  getFlightsForRoute,
  getHotelsByDestination,
  getActivitiesByDestination,
  getSuggestedActivities,
  Tour,
  Flight,
  Hotel,
  Activity,
  DepartureDate,
  DepartureCity,
} from "@/data";

// Tool definitions for LLM function calling
export const toolDefinitions = [
  {
    type: "function" as const,
    function: {
      name: "getCountries",
      description: "Get list of supported destinations (Egypt, Jordan, Bali).",
      parameters: { type: "object", properties: {}, required: [] },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "searchTours",
      description: "Search/browse tours with flexible filtering and sorting. Shows tour cards to user.",
      parameters: {
        type: "object",
        properties: {
          destination: {
            type: "string",
            enum: ["all", "egypt", "jordan", "bali"],
            description: "Filter by destination",
          },
          nextDays: {
            type: "number",
            description: "Find tours departing in next X days",
          },
          month: {
            type: "number",
            description: "Month number 1-12",
          },
          maxPrice: {
            type: "number",
            description: "Maximum price per person (e.g., 1500 for tours under $1500)",
          },
          minPrice: {
            type: "number",
            description: "Minimum price per person",
          },
          maxDays: {
            type: "number",
            description: "Maximum tour duration in days",
          },
          minDays: {
            type: "number",
            description: "Minimum tour duration in days",
          },
          minRating: {
            type: "number",
            description: "Minimum rating (e.g., 4.5 for highly rated tours)",
          },
          minSpots: {
            type: "number",
            description: "Minimum spots available (for availability filtering)",
          },
          sortBy: {
            type: "string",
            enum: ["price", "date", "rating", "duration"],
            description: "Sort results by: price (lowest first), date (soonest first), rating (highest first), duration (shortest first)",
          },
          query: {
            type: "string",
            description: "Search tours by name, highlights, or activities (e.g., 'snorkeling', 'yoga', 'pyramids')",
          },
        },
        required: [],
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "findTourByName",
      description: "Find a tour ID by name. Use this when user wants to BOOK a tour by name. Returns tour ID only, no cards shown. Then call getTourDates with the ID.",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Tour name to search (e.g., 'Pyramids', 'Petra', 'Wellness', 'Nile')",
          },
        },
        required: ["query"],
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "getTourDates",
      description: "Get available departure dates for a tour. Requires tourId. If you don't have the ID, use searchTours first to find it.",
      parameters: {
        type: "object",
        properties: {
          tourId: {
            type: "string",
            description: "The tour ID (e.g., 'egypt-1', 'jordan-1', 'bali-2')",
          },
        },
        required: ["tourId"],
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "askTravelerCount",
      description: "Show UI for user to select number of travelers. For tours: call after date selection, before flights. For custom trips: call after activities selection, before booking summary.",
      parameters: {
        type: "object",
        properties: {
          tourId: {
            type: "string",
            description: "The tour ID being booked (optional for custom trips)",
          },
          destination: {
            type: "string",
            description: "Destination for custom trips (optional, use when no tourId)",
          },
          maxTravelers: {
            type: "number",
            description: "Maximum number of travelers (default 10)",
          },
        },
        required: [],
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "getFlightsForTour",
      description: "Get flight options for a tour booking. Shows flights from user's departure city to tour destination. Only call AFTER user has selected traveler count.",
      parameters: {
        type: "object",
        properties: {
          tourId: {
            type: "string",
            description: "The tour ID",
          },
          departureCityCode: {
            type: "string",
            description: "User's departure city airport code (e.g., JFK, LHR)",
          },
        },
        required: ["tourId"],
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "getDepartureCities",
      description: "Get list of available departure cities for flights.",
      parameters: { type: "object", properties: {}, required: [] },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "startCustomTrip",
      description: "Start planning a custom trip. Returns suggested itinerary based on destination and duration.",
      parameters: {
        type: "object",
        properties: {
          destination: {
            type: "string",
            enum: ["egypt", "jordan", "bali"],
            description: "Destination country",
          },
          days: {
            type: "number",
            description: "Trip duration in days",
          },
        },
        required: ["destination", "days"],
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "askFlyOutDate",
      description: "Show calendar UI for user to select their fly-out date for a custom trip. Call this after user clicks 'Start Planning' on custom trip.",
      parameters: {
        type: "object",
        properties: {
          destination: {
            type: "string",
            enum: ["egypt", "jordan", "bali"],
            description: "Destination country",
          },
          days: {
            type: "number",
            description: "Trip duration in days",
          },
        },
        required: ["destination", "days"],
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "getFlights",
      description: "Get flight options to a destination for custom trips.",
      parameters: {
        type: "object",
        properties: {
          destination: {
            type: "string",
            enum: ["egypt", "jordan", "bali"],
          },
          fromCity: {
            type: "string",
            description: "Departure city code (optional)",
          },
        },
        required: ["destination"],
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "getHotels",
      description: "Get hotel options at a destination.",
      parameters: {
        type: "object",
        properties: {
          destination: {
            type: "string",
            enum: ["egypt", "jordan", "bali"],
          },
        },
        required: ["destination"],
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "getActivities",
      description: "Get activities at a destination.",
      parameters: {
        type: "object",
        properties: {
          destination: {
            type: "string",
            enum: ["egypt", "jordan", "bali"],
          },
        },
        required: ["destination"],
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "createBookingSummary",
      description: "Create final booking summary for checkout.",
      parameters: {
        type: "object",
        properties: {
          type: { type: "string", enum: ["tour", "custom"] },
          tourId: { type: "string" },
          dateId: { type: "string", description: "The departure date (e.g., '2025-02-10')" },
          flightId: { type: "string" },
          departureCity: { type: "string", description: "Departure city name (e.g., 'Karachi', 'Dubai')" },
          hotelId: { type: "string" },
          activityIds: { type: "array", items: { type: "string" } },
          nights: { type: "number" },
          travelers: { type: "number" },
          flyOutDate: { type: "string", description: "Fly-out date for custom trips (e.g., '2025-02-15')" },
          destination: { type: "string", description: "Destination for custom trips (e.g., 'egypt', 'jordan', 'bali')" },
        },
        required: ["type"],
      },
    },
  },
];

// Tool result types
export type ToolResult = {
  type: "countries" | "tours" | "tourDates" | "tourLookup" | "flights" | "hotels" | "activities" | "departureCities" | "customPlan" | "booking" | "travelers" | "flyOutDate" | "error";
  data: unknown;
  meta?: {
    destination?: string;
    isPreview?: boolean;
    moreAvailable?: { [key: string]: number };
    step?: string;
    tourId?: string;
    suggestedDays?: number;
    tripDays?: number;
    fromCity?: string;
    fallbackUsed?: boolean;
    appliedFilters?: string[];
    maxTravelers?: number;
  };
};

export interface BookingDetails {
  bookingType: "tour" | "custom";
  items: { type: "tour" | "flight" | "hotel" | "activity"; name: string; price: number }[];
  totalPrice: number;
  tourId?: string;
  dateId?: string;
  destination?: string;
  duration?: string;
  departureDate?: string;
  returnDate?: string;
  departureCity?: string;
  travelers?: number;
}

export interface CustomPlanSuggestion {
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

// Tool execution
export function executeTool(
  toolName: string,
  args: Record<string, unknown>
): ToolResult {
  switch (toolName) {
    case "getCountries": {
      return { type: "countries", data: getCountries() };
    }

    case "searchTours": {
      const destination = args.destination as string | undefined;
      const nextDays = args.nextDays as number | undefined;
      const month = args.month as number | undefined;
      const year = (args.year as number) || new Date().getFullYear();
      const maxPrice = args.maxPrice as number | undefined;
      const minPrice = args.minPrice as number | undefined;
      const maxDays = args.maxDays as number | undefined;
      const minDays = args.minDays as number | undefined;
      const minRating = args.minRating as number | undefined;
      const minSpots = args.minSpots as number | undefined;
      const sortBy = args.sortBy as "price" | "date" | "rating" | "duration" | undefined;
      const query = args.query as string | undefined;

      let tours: Tour[];
      let fallbackUsed = false;
      const appliedFilters: string[] = [];

      // Helper to get earliest departure date for a tour
      const getEarliestDate = (tour: Tour): Date => {
        const dates = tour.departureDates.map(d => new Date(d.date));
        return new Date(Math.min(...dates.map(d => d.getTime())));
      };

      // Helper to get max spots available for a tour
      const getMaxSpots = (tour: Tour): number => {
        return Math.max(...tour.departureDates.map(d => d.spotsLeft));
      };

      // Start with base set
      if (nextDays) {
        tours = getToursInNextDays(nextDays, destination === "all" ? undefined : destination);
        appliedFilters.push(`next ${nextDays} days`);
        // Fallback: if no tours in date range, show all tours for destination (or all)
        if (tours.length === 0) {
          tours = destination && destination !== "all"
            ? getToursByDestination(destination)
            : getAllTours();
          fallbackUsed = true;
        }
      } else if (month) {
        tours = getToursByMonth(month, year, destination === "all" ? undefined : destination);
        appliedFilters.push(`month ${month}`);
        // Fallback: if no tours in that month, show all tours for destination (or all)
        if (tours.length === 0) {
          tours = destination && destination !== "all"
            ? getToursByDestination(destination)
            : getAllTours();
          fallbackUsed = true;
        }
      } else if (destination && destination !== "all") {
        tours = getToursByDestination(destination);
        appliedFilters.push(destination);
      } else {
        // Check if any filters are applied - if so, search all tours
        const hasFilters = maxPrice || minPrice || maxDays || minDays || minRating || minSpots || sortBy || query;
        if (hasFilters) {
          tours = getAllTours();
        } else {
          // No filters - show preview (1 from each)
          tours = getOneTourPerDestination();
          const moreAvailable: { [key: string]: number } = {};
          ["egypt", "jordan", "bali"].forEach(dest => {
            const count = getTourCountByDestination(dest);
            if (count > 1) moreAvailable[dest] = count - 1;
          });
          return { type: "tours", data: tours, meta: { isPreview: true, moreAvailable } };
        }
      }

      // Apply text search filter
      if (query) {
        const q = query.toLowerCase();
        const beforeCount = tours.length;
        tours = tours.filter(t =>
          t.title.toLowerCase().includes(q) ||
          t.highlights.some(h => h.toLowerCase().includes(q)) ||
          t.itinerary.some(i => i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)) ||
          t.included.some(i => i.toLowerCase().includes(q))
        );
        appliedFilters.push(`"${query}"`);
        // Fallback if no matches
        if (tours.length === 0 && beforeCount > 0) {
          tours = destination && destination !== "all"
            ? getToursByDestination(destination)
            : getAllTours();
          fallbackUsed = true;
        }
      }

      // Apply price filter
      if (maxPrice !== undefined) {
        const beforeCount = tours.length;
        tours = tours.filter(t => t.price <= maxPrice);
        appliedFilters.push(`under $${maxPrice}`);
        // Fallback if no matches - show all sorted by price
        if (tours.length === 0 && beforeCount > 0) {
          tours = destination && destination !== "all"
            ? getToursByDestination(destination)
            : getAllTours();
          tours = tours.sort((a, b) => a.price - b.price);
          fallbackUsed = true;
        }
      }
      if (minPrice !== undefined) {
        tours = tours.filter(t => t.price >= minPrice);
        appliedFilters.push(`over $${minPrice}`);
      }

      // Apply duration filter
      if (maxDays !== undefined) {
        const beforeCount = tours.length;
        tours = tours.filter(t => t.durationDays <= maxDays);
        appliedFilters.push(`${maxDays} days or less`);
        // Fallback if no matches - show all sorted by duration
        if (tours.length === 0 && beforeCount > 0) {
          tours = destination && destination !== "all"
            ? getToursByDestination(destination)
            : getAllTours();
          tours = tours.sort((a, b) => a.durationDays - b.durationDays);
          fallbackUsed = true;
        }
      }
      if (minDays !== undefined) {
        tours = tours.filter(t => t.durationDays >= minDays);
        appliedFilters.push(`${minDays}+ days`);
      }

      // Apply rating filter
      if (minRating !== undefined) {
        const beforeCount = tours.length;
        tours = tours.filter(t => t.rating >= minRating);
        appliedFilters.push(`${minRating}+ rating`);
        // Fallback if no matches - show all sorted by rating
        if (tours.length === 0 && beforeCount > 0) {
          tours = destination && destination !== "all"
            ? getToursByDestination(destination)
            : getAllTours();
          tours = tours.sort((a, b) => b.rating - a.rating);
          fallbackUsed = true;
        }
      }

      // Apply availability filter
      if (minSpots !== undefined) {
        const beforeCount = tours.length;
        tours = tours.filter(t => getMaxSpots(t) >= minSpots);
        appliedFilters.push(`${minSpots}+ spots`);
        // Fallback if no matches - show all sorted by availability
        if (tours.length === 0 && beforeCount > 0) {
          tours = destination && destination !== "all"
            ? getToursByDestination(destination)
            : getAllTours();
          tours = tours.sort((a, b) => getMaxSpots(b) - getMaxSpots(a));
          fallbackUsed = true;
        }
      }

      // Apply sorting
      if (sortBy) {
        switch (sortBy) {
          case "price":
            tours = tours.sort((a, b) => a.price - b.price);
            appliedFilters.push("sorted by price");
            break;
          case "date":
            tours = tours.sort((a, b) => getEarliestDate(a).getTime() - getEarliestDate(b).getTime());
            appliedFilters.push("sorted by date");
            break;
          case "rating":
            tours = tours.sort((a, b) => b.rating - a.rating);
            appliedFilters.push("sorted by rating");
            break;
          case "duration":
            tours = tours.sort((a, b) => a.durationDays - b.durationDays);
            appliedFilters.push("sorted by duration");
            break;
        }
      }

      return {
        type: "tours",
        data: tours,
        meta: {
          destination: destination === "all" ? undefined : destination,
          fallbackUsed,
          appliedFilters: appliedFilters.length > 0 ? appliedFilters : undefined,
        },
      };
    }

    case "findTourByName": {
      const query = args.query as string;
      const q = query.toLowerCase();
      const allTours = getAllTours();

      // Find matching tours
      const matches = allTours.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.highlights.some(h => h.toLowerCase().includes(q))
      );

      if (matches.length === 0) {
        return {
          type: "tourLookup",
          data: { found: false, message: `No tour found matching "${query}". Try searchTours to see available tours.` },
        };
      }

      // Return the best match (first one)
      const tour = matches[0];
      return {
        type: "tourLookup",
        data: {
          found: true,
          tourId: tour.id,
          tourTitle: tour.title,
          destination: tour.destination,
        },
      };
    }

    case "getTourDates": {
      const tourId = args.tourId as string;
      const tour = getTourById(tourId);
      if (!tour) {
        return { type: "error", data: { message: `Tour "${tourId}" not found. Use searchTours first to find available tours.` } };
      }
      return {
        type: "tourDates",
        data: { tour, dates: tour.departureDates },
        meta: { tourId: tour.id, step: "select_date" },
      };
    }

    case "askTravelerCount": {
      const tourId = args.tourId as string | undefined;
      const destination = args.destination as string | undefined;
      const maxTravelers = (args.maxTravelers as number) || 10;

      if (tourId) {
        const tour = getTourById(tourId);
        return {
          type: "travelers",
          data: { tourId, tour },
          meta: { tourId, step: "select_travelers", maxTravelers },
        };
      }

      // Custom trip - no tour, just destination context
      return {
        type: "travelers",
        data: { destination },
        meta: { destination, step: "select_travelers", maxTravelers },
      };
    }

    case "getFlightsForTour": {
      const tourId = args.tourId as string;
      const departureCityCode = args.departureCityCode as string | undefined;
      const tour = getTourById(tourId);
      if (!tour) {
        return { type: "error", data: { message: "Tour not found" } };
      }

      const cities = getDepartureCities();

      // If departure city is provided, get flights from that city
      if (departureCityCode) {
        const flights = getFlightsForRoute(departureCityCode, tour.destination);
        return {
          type: "flights",
          data: flights,
          meta: { tourId, step: "select_flight", destination: tour.destination, fromCity: departureCityCode },
        };
      }

      // Otherwise, show city selection first (no flights yet)
      return {
        type: "flights",
        data: { flights: [], cities, tour },
        meta: { tourId, step: "select_flight", destination: tour.destination },
      };
    }

    case "getDepartureCities": {
      return { type: "departureCities", data: getDepartureCities() };
    }

    case "askFlyOutDate": {
      const destination = args.destination as string;
      const days = args.days as number;
      return {
        type: "flyOutDate",
        data: { destination, days },
        meta: { destination, step: "select_fly_out_date", tripDays: days },
      };
    }

    case "startCustomTrip": {
      const destination = args.destination as string;
      const days = args.days as number;

      const activities = getSuggestedActivities(destination, days);
      const flights = getFlightsByDestination(destination);
      const hotels = getHotelsByDestination(destination);

      const avgFlightPrice = flights.reduce((s, f) => s + f.price, 0) / flights.length;
      const avgHotelPrice = hotels.reduce((s, h) => s + h.pricePerNight, 0) / hotels.length;
      const avgActivityPrice = activities.reduce((s, a) => s + a.price, 0) / Math.max(activities.length, 1);

      const suggestion: CustomPlanSuggestion = {
        destination,
        days,
        suggestedActivities: activities,
        suggestedBudget: {
          flights: `$${Math.round(avgFlightPrice)}`,
          hotels: `$${Math.round(avgHotelPrice * days)}/total`,
          activities: `$${Math.round(avgActivityPrice * Math.min(days, activities.length))}`,
          total: `$${Math.round(avgFlightPrice + (avgHotelPrice * days) + (avgActivityPrice * Math.min(days, activities.length)))}`,
        },
      };

      return {
        type: "customPlan",
        data: suggestion,
        meta: { destination, step: "custom_overview", suggestedDays: days },
      };
    }

    case "getFlights": {
      const destination = args.destination as string;
      const flights = getFlightsByDestination(destination);
      return { type: "flights", data: flights, meta: { destination } };
    }

    case "getHotels": {
      const destination = args.destination as string;
      const hotels = getHotelsByDestination(destination);
      return { type: "hotels", data: hotels, meta: { destination } };
    }

    case "getActivities": {
      const destination = args.destination as string;
      const activities = getActivitiesByDestination(destination);
      return { type: "activities", data: activities, meta: { destination } };
    }

    case "createBookingSummary": {
      const bookingType = args.type as "tour" | "custom";
      const items: { type: "tour" | "flight" | "hotel" | "activity"; name: string; price: number }[] = [];
      const travelers = (args.travelers as number) || 1;

      let destination: string | undefined;
      let duration: string | undefined;
      let departureDate: string | undefined;
      let returnDate: string | undefined;
      let departureCity: string | undefined;

      if (bookingType === "tour" && args.tourId) {
        const tour = getTourById(args.tourId as string);
        if (tour) {
          items.push({ type: "tour", name: tour.title, price: tour.price * travelers });
          destination = tour.destination;
          duration = tour.duration;

          // Find selected date
          const dateId = args.dateId as string | undefined;
          if (dateId) {
            const selectedDate = tour.departureDates.find(d => d.date === dateId);
            if (selectedDate) {
              departureDate = selectedDate.date;
              returnDate = selectedDate.endDate;
            }
          }
        }
      }

      // Handle custom trip fly-out date
      if (bookingType === "custom") {
        destination = args.destination as string | undefined;
        const nights = (args.nights as number) || 5;
        duration = `${nights} days`;
        
        const flyOutDate = args.flyOutDate as string | undefined;
        if (flyOutDate) {
          departureDate = flyOutDate;
          const returnDt = new Date(flyOutDate);
          returnDt.setDate(returnDt.getDate() + nights);
          returnDate = returnDt.toISOString().split("T")[0];
        }
      }

      if (args.flightId) {
        const allFlights = [
          ...getFlightsByDestination("egypt"),
          ...getFlightsByDestination("jordan"),
          ...getFlightsByDestination("bali"),
        ];
        const flight = allFlights.find(f => f.id === args.flightId);
        if (flight) {
          items.push({ type: "flight", name: `${flight.airline} ${flight.flightNumber}`, price: flight.price * travelers });
        }
      }

      // Track departure city even if no flight selected
      if (args.departureCity) {
        departureCity = args.departureCity as string;
      }

      if (args.hotelId) {
        const allHotels = [
          ...getHotelsByDestination("egypt"),
          ...getHotelsByDestination("jordan"),
          ...getHotelsByDestination("bali"),
        ];
        const hotel = allHotels.find(h => h.id === args.hotelId);
        const nights = (args.nights as number) || 5;
        if (hotel) {
          items.push({ type: "hotel", name: `${hotel.name} (${nights} nights)`, price: hotel.pricePerNight * nights });
        }
      }

      if (args.activityIds && Array.isArray(args.activityIds)) {
        const allActivities = [
          ...getActivitiesByDestination("egypt"),
          ...getActivitiesByDestination("jordan"),
          ...getActivitiesByDestination("bali"),
        ];
        (args.activityIds as string[]).forEach(id => {
          const activity = allActivities.find(a => a.id === id);
          if (activity) {
            items.push({ type: "activity", name: activity.title, price: activity.price * travelers });
          }
        });
      }

      const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

      return {
        type: "booking",
        data: {
          bookingType,
          items,
          totalPrice,
          tourId: args.tourId as string,
          dateId: args.dateId as string,
          destination,
          duration,
          departureDate,
          returnDate,
          departureCity,
          travelers,
        } as BookingDetails,
      };
    }

    default:
      return { type: "error", data: { message: `Unknown tool: ${toolName}` } };
  }
}

// Re-export types
export type { Tour, Flight, Hotel, Activity, DepartureDate, DepartureCity };
