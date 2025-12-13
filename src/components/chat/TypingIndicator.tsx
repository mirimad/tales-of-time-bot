export function TypingIndicator() {
  return (
    <div className="flex justify-start animate-fade-in">
      <div className="flex gap-3 max-w-[85%]">
        {/* Avatar */}
        <div className="flex-shrink-0 mt-1">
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
        </div>

        {/* Typing dots */}
        <div className="px-5 py-4 rounded-2xl rounded-tl-md bg-chat-surface border border-chat-border/50">
          <div className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full bg-chat-accent animate-typing"
              style={{ animationDelay: "0ms" }}
            />
            <span
              className="w-2 h-2 rounded-full bg-chat-accent animate-typing"
              style={{ animationDelay: "200ms" }}
            />
            <span
              className="w-2 h-2 rounded-full bg-chat-accent animate-typing"
              style={{ animationDelay: "400ms" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}


