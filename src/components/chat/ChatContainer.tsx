"use client";

import { useState, useCallback, useRef } from "react";
import { Message, ModelProvider, TripSelections, BookingDetails, Tour, Flight, Hotel, Activity, DepartureDate, DepartureCity } from "@/types/chat";
import { ChatHeader } from "./ChatHeader";
import { MessageList } from "./MessageList";
import { ChatInput, ChatInputHandle } from "./ChatInput";
import { CheckoutModal, BookingDetails as CheckoutBookingDetails } from "@/components/cards/CheckoutModal";

const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    content: "Hi! 👋 I help with trips to **Egypt**, **Jordan**, and **Bali**.\n\nWant to see **group tours** or plan a **custom trip**?",
    sender: "bot",
    timestamp: new Date(),
  },
];

export function ChatContainer() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [selectedModel, setSelectedModel] = useState<ModelProvider>("openai");
  const [selections, setSelections] = useState<TripSelections>({
    selectedActivities: [],
  });
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutBookingDetails, setCheckoutBookingDetails] = useState<CheckoutBookingDetails>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [debugOpen, setDebugOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const chatInputRef = useRef<ChatInputHandle>(null);

  // Check if we're in an active booking flow
  const isInBookingFlow = !!(
    selections.selectedTour ||
    selections.selectedDate ||
    selections.selectedDepartureCity ||
    selections.selectedFlight ||
    selections.customTripDestination
  );

  // Handle starting over / canceling current flow
  const handleStartOver = useCallback(() => {
    setSelections({ selectedActivities: [] });
    const resetMessage: Message = {
      id: Date.now().toString(),
      content: "No problem! What would you like to do?",
      sender: "bot",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, resetMessage]);
    setTimeout(() => chatInputRef.current?.focus(), 100);
  }, []);

  // Send a message to the chat API
  const sendToChat = useCallback(async (content: string) => {
    // Check for cancel phrases
    const cancelPhrases = ["cancel", "start over", "never mind", "reset", "different tour", "forget it"];
    const lowerContent = content.toLowerCase();
    if (cancelPhrases.some(phrase => lowerContent.includes(phrase)) && isInBookingFlow) {
      handleStartOver();
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    const botMessageId = (Date.now() + 1).toString();
    setMessages((prev) => [
      ...prev,
      {
        id: botMessageId,
        content: "",
        sender: "bot",
        timestamp: new Date(),
        isLoading: true,
      },
    ]);
    setIsProcessing(true);

    try {
      const messageHistory = messages.slice(-10).map((m) => ({
        role: m.sender === "user" ? "user" as const : "assistant" as const,
        content: m.content,
      }));
      messageHistory.push({ role: "user", content });

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: messageHistory,
          model: selectedModel,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      setMessages((prev) =>
        prev.map((m) =>
          m.id === botMessageId
            ? {
                ...m,
                content: data.content || data.message || "",
                toolResults: data.toolResults,
                isLoading: false,
              }
            : m
        )
      );

      // Extract custom trip context from tool results
      if (data.toolResults) {
        for (const result of data.toolResults) {
          if (result.type === "customPlan" && result.meta) {
            setSelections((prev) => ({
              ...prev,
              customTripDestination: result.meta.destination,
              customTripDays: result.meta.suggestedDays,
            }));
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === botMessageId
            ? {
                ...m,
                content: "I'm sorry, I encountered an error. Please make sure the API keys are configured and try again.",
                isLoading: false,
              }
            : m
        )
      );
    } finally {
      setIsProcessing(false);
      setTimeout(() => chatInputRef.current?.focus(), 100);
    }
  }, [messages, selectedModel, isInBookingFlow, handleStartOver]);

  // Handle tour booking - when user clicks "Book Now" from modal
  const handleBookTour = useCallback((tour: Tour) => {
    setSelections((prev) => ({ ...prev, selectedTour: tour }));
    sendToChat(`I want to book tour ${tour.id} (${tour.title})`);
  }, [sendToChat]);

  // Handle date selection
  const handleSelectDate = useCallback((tour: Tour, date: DepartureDate) => {
    setSelections((prev) => ({ ...prev, selectedDate: date, selectedTour: tour }));
    const formattedDate = new Date(date.date).toLocaleDateString("en-US", { month: "short", day: "numeric" });
    sendToChat(`Selected ${formattedDate} for tour ${tour.id}`);
  }, [sendToChat]);

  // Handle departure city selection
  const handleSelectDepartureCity = useCallback((city: DepartureCity) => {
    setSelections((prev) => ({ ...prev, selectedDepartureCity: city }));
    sendToChat(`Flying from ${city.city} (${city.code})`);
  }, [sendToChat]);

  // Handle travelers count selection
  const handleSelectTravelers = useCallback((count: number) => {
    setSelections((prev) => ({ ...prev, travelers: count }));
    sendToChat(`${count} ${count === 1 ? 'traveler' : 'travelers'}`);
  }, [sendToChat]);

  // Handle no flight option
  const handleNoFlight = useCallback(() => {
    setSelections((prev) => ({ ...prev, selectedFlight: undefined }));
    sendToChat("I'll arrange my own flight");
  }, [sendToChat]);

  // Handle flight selection
  const handleSelectFlight = useCallback((flight: Flight) => {
    setSelections((prev) => ({
      ...prev,
      selectedFlight: prev.selectedFlight?.id === flight.id ? undefined : flight,
    }));
    sendToChat(`I'll take the ${flight.airline} ${flight.flightNumber} flight`);
  }, [sendToChat]);

  // Handle hotel selection
  const handleSelectHotel = useCallback((hotel: Hotel) => {
    const isDeselecting = selections.selectedHotel?.id === hotel.id;
    setSelections((prev) => ({
      ...prev,
      selectedHotel: isDeselecting ? undefined : hotel,
    }));
    // For custom trips, trigger next step
    if (!isDeselecting && selections.customTripDestination) {
      sendToChat(`I'll stay at ${hotel.name}`);
    }
  }, [selections.selectedHotel?.id, selections.customTripDestination, sendToChat]);

  // Handle activity selection (toggle)
  const handleSelectActivity = useCallback((activity: Activity) => {
    setSelections((prev) => {
      const isSelected = prev.selectedActivities.some((a) => a.id === activity.id);
      return {
        ...prev,
        selectedActivities: isSelected
          ? prev.selectedActivities.filter((a) => a.id !== activity.id)
          : [...prev.selectedActivities, activity],
      };
    });
  }, []);

  // Handle fly-out date selection for custom trips
  const handleSelectFlyOutDate = useCallback((date: string) => {
    setSelections((prev) => ({ ...prev, customTripFlyOutDate: date }));
    const formattedDate = new Date(date).toLocaleDateString("en-US", { 
      weekday: "short", month: "short", day: "numeric" 
    });
    sendToChat(`I want to fly out on ${formattedDate}`);
  }, [sendToChat]);

  // Handle when user is done selecting activities
  const handleDoneSelectingActivities = useCallback(() => {
    const activityCount = selections.selectedActivities.length;
    if (activityCount > 0) {
      const activityNames = selections.selectedActivities.map(a => a.title).join(", ");
      sendToChat(`I've selected ${activityCount} activities: ${activityNames}`);
    } else {
      sendToChat("I'll skip activities for now");
    }
  }, [selections.selectedActivities, sendToChat]);

  // Handle proceed with custom trip - triggers the booking flow
  const handleProceedCustomTrip = useCallback(() => {
    if (selections.customTripDestination) {
      sendToChat(`Let's start planning my ${selections.customTripDays || 5}-day ${selections.customTripDestination} trip - when should I fly out?`);
    } else {
      sendToChat("Let's start planning - when should I fly out?");
    }
  }, [sendToChat, selections.customTripDestination, selections.customTripDays]);

  // Handle checkout initiation from booking result
  const handleInitiateCheckout = useCallback((booking: BookingDetails) => {
    // Build detailed booking info - prefer selections for custom trips, otherwise use booking data
    const details: CheckoutBookingDetails = {};
    const isCustomTrip = booking.bookingType === "custom" || !!selections.customTripDestination;

    if (isCustomTrip) {
      // Custom trip - build from selections
      const nights = selections.customTripDays || 5;
      const travelers = selections.travelers || 1;

      details.tour = {
        title: `${nights}-Day ${selections.customTripDestination?.charAt(0).toUpperCase()}${selections.customTripDestination?.slice(1)} Trip`,
        destination: selections.customTripDestination || "",
        duration: `${nights} days`,
        price: 0, // Custom trips don't have a base tour price
      };

      // Fly-out date for custom trip
      if (selections.customTripFlyOutDate) {
        const flyOutDate = new Date(selections.customTripFlyOutDate);
        const returnDate = new Date(flyOutDate);
        returnDate.setDate(returnDate.getDate() + nights);
        details.date = {
          start: selections.customTripFlyOutDate,
          end: returnDate.toISOString().split("T")[0],
        };
      }

      // Flight from selections
      if (selections.selectedFlight) {
        details.flight = {
          airline: selections.selectedFlight.airline,
          flightNumber: selections.selectedFlight.flightNumber,
          departure: selections.selectedFlight.departure.time,
          arrival: selections.selectedFlight.arrival.time,
          price: selections.selectedFlight.price * travelers,
        };
      }

      // Hotel from selections
      if (selections.selectedHotel) {
        details.hotel = {
          name: selections.selectedHotel.name,
          location: selections.selectedHotel.location,
          pricePerNight: selections.selectedHotel.pricePerNight,
          nights: nights,
          totalPrice: selections.selectedHotel.pricePerNight * nights,
        };
      }

      // Activities from selections
      if (selections.selectedActivities.length > 0) {
        details.activities = selections.selectedActivities.map(a => ({
          title: a.title,
          price: a.price * travelers,
        }));
      }

      details.travelers = travelers;
    } else {
      // Tour booking - use booking data with selection fallbacks
      if (booking.destination || selections.selectedTour) {
        const tour = selections.selectedTour;
        details.tour = {
          title: booking.items.find(i => i.type === "tour")?.name || tour?.title || "Tour",
          destination: booking.destination || tour?.destination || "",
          duration: booking.duration || tour?.duration || "",
          price: booking.items.find(i => i.type === "tour")?.price || tour?.price || 0,
        };
      }

      if (booking.departureDate || selections.selectedDate) {
        details.date = {
          start: booking.departureDate || selections.selectedDate?.date || "",
          end: booking.returnDate || selections.selectedDate?.endDate || "",
        };
      }

      if (booking.departureCity || selections.selectedDepartureCity) {
        details.departureCity = {
          city: booking.departureCity || selections.selectedDepartureCity?.city || "",
          code: selections.selectedDepartureCity?.code || "",
          country: selections.selectedDepartureCity?.country || "",
        };
      }

      const flightItem = booking.items.find(i => i.type === "flight");
      if (flightItem || selections.selectedFlight) {
        details.flight = {
          airline: selections.selectedFlight?.airline || "",
          flightNumber: selections.selectedFlight?.flightNumber || "",
          departure: selections.selectedFlight?.departure.time || "",
          arrival: selections.selectedFlight?.arrival.time || "",
          price: flightItem?.price || selections.selectedFlight?.price || 0,
        };
      }

      // Use travelers from booking result (set by LLM) or fallback to 1
      details.travelers = booking.travelers || selections.travelers || 1;
    }

    setCheckoutBookingDetails(details);
    setCheckoutOpen(true);
  }, [selections]);

  // Handle checkout completion
  const handleCheckoutComplete = useCallback((bookingId: string) => {
    const confirmationMessage: Message = {
      id: Date.now().toString(),
      content: `🎉 **Booking Confirmed!**\n\nYour reference is **${bookingId}**.\n\nYou'll receive a confirmation email shortly. Anything else I can help with?`,
      sender: "bot",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, confirmationMessage]);
    setSelections({ selectedActivities: [] });
    setCheckoutOpen(false);
  }, []);

  // Copy debug JSON to clipboard
  const handleCopyDebug = useCallback(() => {
    const debugData = messages.map(m => ({
      sender: m.sender,
      content: m.content,
      toolResults: m.toolResults,
      timestamp: m.timestamp.toISOString(),
    }));
    navigator.clipboard.writeText(JSON.stringify(debugData, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [messages]);

  // Create selection handlers for ToolResultRenderer
  const toolResultHandlers = {
    onBookTour: handleBookTour,
    onSelectDate: handleSelectDate,
    onSelectFlight: handleSelectFlight,
    onSelectHotel: handleSelectHotel,
    onSelectActivity: handleSelectActivity,
    onDoneSelectingActivities: handleDoneSelectingActivities,
    onSelectDepartureCity: handleSelectDepartureCity,
    onSelectTravelers: handleSelectTravelers,
    onSelectFlyOutDate: handleSelectFlyOutDate,
    onNoFlight: handleNoFlight,
    onInitiateCheckout: handleInitiateCheckout,
    onProceedCustomTrip: handleProceedCustomTrip,
    selectedFlight: selections.selectedFlight,
    selectedHotel: selections.selectedHotel,
    selectedActivities: selections.selectedActivities,
    selectedDate: selections.selectedDate,
    selectedDepartureCity: selections.selectedDepartureCity,
    selectedFlyOutDate: selections.customTripFlyOutDate,
  };

  // Check if latest message requires user selection (disable chat input)
  const lastMessage = messages[messages.length - 1];
  const requiresSelection = lastMessage?.toolResults?.some(result =>
    result.type === "tourDates" ||
    result.type === "travelers" ||
    result.type === "flights" ||
    result.type === "departureCities" ||
    result.type === "hotels" ||
    result.type === "activities" ||
    result.type === "flyOutDate"
  ) ?? false;

  const inputDisabled = isProcessing || requiresSelection;

  // Format messages for debug view
  const debugJson = JSON.stringify(
    messages.map(m => ({
      sender: m.sender,
      content: m.content,
      toolResults: m.toolResults,
      timestamp: m.timestamp.toISOString(),
    })),
    null,
    2
  );

  return (
    <div className="flex h-full">
      {/* Main Chat Area */}
      <div className={`flex flex-col h-full transition-all duration-300 ${debugOpen ? 'w-1/2' : 'w-full max-w-4xl mx-auto'}`}>
        <ChatHeader
          selectedModel={selectedModel}
          onModelChange={setSelectedModel}
        />
        <MessageList
          messages={messages}
          toolResultHandlers={toolResultHandlers}
        />

        {/* Start Over button during booking flow */}
        {isInBookingFlow && !isProcessing && (
          <div className="px-4 pb-2">
            <button
              onClick={handleStartOver}
              className="text-xs text-chat-muted hover:text-chat-text transition-colors flex items-center gap-1.5"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Start over
            </button>
          </div>
        )}

        <ChatInput
          ref={chatInputRef}
          onSend={sendToChat}
          disabled={inputDisabled}
          placeholder={requiresSelection ? "Please select an option above..." : undefined}
        />

        {/* Checkout Modal */}
        <CheckoutModal
          isOpen={checkoutOpen}
          onClose={() => setCheckoutOpen(false)}
          bookingDetails={checkoutBookingDetails}
          onComplete={handleCheckoutComplete}
        />
      </div>

      {/* Debug Toggle Button */}
      <button
        onClick={() => setDebugOpen(!debugOpen)}
        className={`fixed top-4 right-4 z-50 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
          debugOpen
            ? 'bg-chat-accent text-white'
            : 'bg-chat-elevated border border-chat-border text-chat-muted hover:text-chat-text'
        }`}
      >
        {debugOpen ? '✕ Close' : '{ } Debug'}
      </button>

      {/* Debug Panel */}
      {debugOpen && (
        <div className="w-1/2 h-full border-l border-chat-border bg-[#0d0d0d] flex flex-col">
          {/* Debug Header */}
          <div className="px-4 py-3 border-b border-chat-border/50 flex items-center justify-between">
            <h3 className="text-sm font-mono text-chat-text">Messages JSON</h3>
            <button
              onClick={handleCopyDebug}
              className={`px-3 py-1 rounded text-xs font-mono transition-all ${
                copied
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'bg-chat-elevated text-chat-muted hover:text-chat-text'
              }`}
            >
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
          </div>

          {/* Debug Content */}
          <div className="flex-1 overflow-auto p-4">
            <pre className="text-xs font-mono text-chat-text-secondary whitespace-pre-wrap break-words">
              {debugJson}
            </pre>
          </div>

          {/* Selections State */}
          <div className="border-t border-chat-border/50 p-4">
            <h4 className="text-xs font-mono text-chat-muted mb-2">Current Selections</h4>
            <pre className="text-xs font-mono text-chat-text-secondary whitespace-pre-wrap break-words max-h-32 overflow-auto">
              {JSON.stringify({
                selectedTour: selections.selectedTour?.id,
                selectedDate: selections.selectedDate?.date,
                selectedDepartureCity: selections.selectedDepartureCity?.code,
                selectedFlight: selections.selectedFlight?.id,
                selectedHotel: selections.selectedHotel?.id,
                selectedActivities: selections.selectedActivities.map(a => a.id),
                travelers: selections.travelers,
                customTripDestination: selections.customTripDestination,
                customTripDays: selections.customTripDays,
                customTripFlyOutDate: selections.customTripFlyOutDate,
              }, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
