import { Message as MessageType } from "@/types/chat";

interface MessageProps {
  message: MessageType;
  isLatest: boolean;
}

export function Message({ message, isLatest }: MessageProps) {
  const isBot = message.sender === "bot";

  return (
    <div
      className={`flex ${isBot ? "justify-start" : "justify-end"} ${
        isLatest ? "animate-slide-up" : ""
      }`}
    >
      <div
        className={`flex gap-3 max-w-[85%] ${
          isBot ? "flex-row" : "flex-row-reverse"
        }`}
      >
        {/* Avatar */}
        <div className="flex-shrink-0 mt-1">
          {isBot ? (
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-chat-accent/20 to-chat-accent/10 border border-chat-accent/30 flex items-center justify-center">
              <svg
                className="w-4 h-4 text-chat-accent"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          ) : (
            <div className="w-9 h-9 rounded-lg bg-chat-elevated border border-chat-border flex items-center justify-center">
              <svg
                className="w-4 h-4 text-chat-text-secondary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Message content */}
        <div className="flex flex-col gap-1">
          <div
            className={`px-4 py-3 rounded-2xl ${
              isBot
                ? "bg-chat-surface border border-chat-border/50 rounded-tl-md"
                : "bg-gradient-to-r from-chat-accent to-chat-accent-glow text-white rounded-tr-md"
            }`}
          >
            <p className={`text-[15px] leading-relaxed ${isBot ? "text-chat-text" : "text-white"}`}>
              {message.content}
            </p>
          </div>

          {/* Timestamp */}
          <span
            className={`text-xs text-chat-muted px-2 ${
              isBot ? "text-left" : "text-right"
            }`}
          >
            {formatTime(message.timestamp)}
          </span>
        </div>
      </div>
    </div>
  );
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

