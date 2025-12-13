"use client";

import { useState, useMemo } from "react";

interface FlyOutDatePickerProps {
  onSelectDate: (date: string) => void;
  selectedDate?: string;
  tripDays?: number;
  destination?: string;
}

export function FlyOutDatePicker({
  onSelectDate,
  selectedDate: externalSelectedDate,
  tripDays = 5,
  destination
}: FlyOutDatePickerProps) {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  // Internal state for the selected date (before confirmation)
  const [internalSelectedDate, setInternalSelectedDate] = useState<string | undefined>(externalSelectedDate);

  // Use internal state for display, but external for final selection
  const displayedDate = internalSelectedDate;

  const destinationEmoji: Record<string, string> = {
    egypt: "🏛️",
    jordan: "🏜️",
    bali: "🌴",
  };

  // Generate calendar days for current month
  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const days: (Date | null)[] = [];

    // Add empty slots for days before the first day of month
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  }, [currentMonth]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isDateSelectable = (date: Date) => {
    return date >= today;
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getReturnDate = (departureDate: string) => {
    const date = new Date(departureDate);
    date.setDate(date.getDate() + tripDays);
    return date.toISOString().split("T")[0];
  };

  // Only update internal state when clicking a date - don't call onSelectDate yet
  const handleDateClick = (date: Date) => {
    if (isDateSelectable(date)) {
      const isoDate = date.toISOString().split("T")[0];
      setInternalSelectedDate(isoDate);
    }
  };

  // Only call onSelectDate when the confirm button is clicked
  const handleConfirm = () => {
    if (internalSelectedDate) {
      onSelectDate(internalSelectedDate);
    }
  };

  const goToPrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="p-5 rounded-xl bg-chat-surface border border-chat-border/50 max-w-md">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-chat-accent/20 to-chat-accent-glow/20 flex items-center justify-center">
          <svg className="w-5 h-5 text-chat-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <h3 className="font-semibold text-chat-text">When do you want to fly out?</h3>
          <p className="text-sm text-chat-text-secondary">
            {destination && <span className="capitalize">{destinationEmoji[destination] || "✈️"} {destination}</span>} • {tripDays} day trip
          </p>
        </div>
      </div>

      {/* Calendar Navigation */}
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={goToPrevMonth}
          className="p-2 rounded-lg text-chat-muted hover:text-chat-text hover:bg-chat-elevated transition-all"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <span className="font-medium text-chat-text">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </span>
        <button
          onClick={goToNextMonth}
          className="p-2 rounded-lg text-chat-muted hover:text-chat-text hover:bg-chat-elevated transition-all"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Day Names Header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {dayNames.map((day) => (
          <div key={day} className="text-center text-xs text-chat-muted py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 mb-4">
        {calendarDays.map((date, index) => {
          if (!date) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }

          const dateStr = date.toISOString().split("T")[0];
          const isSelected = displayedDate === dateStr;
          const isSelectable = isDateSelectable(date);
          const isToday = date.toDateString() === today.toDateString();

          return (
            <button
              key={dateStr}
              onClick={() => handleDateClick(date)}
              disabled={!isSelectable}
              className={`
                aspect-square rounded-lg text-sm font-medium transition-all
                ${isSelected
                  ? "bg-chat-accent text-white"
                  : isSelectable
                    ? "hover:bg-chat-elevated text-chat-text"
                    : "text-chat-muted/40 cursor-not-allowed"
                }
                ${isToday && !isSelected ? "ring-1 ring-chat-accent/50" : ""}
              `}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>

      {/* Selected Date Display */}
      {displayedDate && (
        <div className="p-3 rounded-lg bg-chat-elevated border border-chat-accent/20 mb-4">
          <div className="flex items-center justify-between text-sm">
            <div>
              <span className="text-chat-muted">Fly out:</span>
              <span className="ml-2 text-chat-text font-medium">{formatDate(displayedDate)}</span>
            </div>
            <span className="text-chat-muted">→</span>
            <div>
              <span className="text-chat-muted">Return:</span>
              <span className="ml-2 text-chat-text font-medium">{formatDate(getReturnDate(displayedDate))}</span>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Button */}
      {displayedDate && (
        <button
          onClick={handleConfirm}
          className="w-full py-2.5 rounded-lg bg-gradient-to-r from-chat-accent to-chat-accent-glow text-white text-sm font-medium hover:shadow-lg hover:shadow-chat-accent/25 transition-all"
        >
          Confirm {formatDate(displayedDate)}
        </button>
      )}
    </div>
  );
}
