"use client";

import { useState, useRef, KeyboardEvent, forwardRef, useImperativeHandle } from "react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export interface ChatInputHandle {
  focus: () => void;
}

export const ChatInput = forwardRef<ChatInputHandle, ChatInputProps>(
  function ChatInput({ onSend, disabled = false, placeholder }, ref) {
    const [message, setMessage] = useState("");
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Expose focus method to parent
    useImperativeHandle(ref, () => ({
      focus: () => {
        textareaRef.current?.focus();
      },
    }));

    const handleSend = () => {
      const trimmed = message.trim();
      if (trimmed && !disabled) {
        onSend(trimmed);
        setMessage("");
        // Reset textarea height
        if (textareaRef.current) {
          textareaRef.current.style.height = "auto";
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    };

    const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setMessage(e.target.value);
      // Auto-resize textarea
      const textarea = e.target;
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`;
    };

    return (
      <div className="px-6 py-4 border-t border-chat-border/50">
        <div className="relative flex items-end gap-3 p-2 rounded-2xl bg-chat-surface border border-chat-border/50 focus-within:border-chat-accent/50 transition-colors duration-200">
          {/* Attachment button */}
          <button
            className="flex-shrink-0 p-2 rounded-lg text-chat-muted hover:text-chat-text hover:bg-chat-elevated transition-all duration-200"
            aria-label="Attach file"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
              />
            </svg>
          </button>

          {/* Input field */}
          <textarea
            ref={textareaRef}
            value={message}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder={placeholder || "Ask the Keeper a question..."}
            disabled={disabled}
            rows={1}
            className="flex-1 bg-transparent text-chat-text placeholder-chat-muted resize-none outline-none text-[15px] leading-relaxed py-2 max-h-40 disabled:opacity-50 disabled:cursor-not-allowed"
          />

          {/* Send button */}
          <button
            onClick={handleSend}
            disabled={!message.trim() || disabled}
            className="flex-shrink-0 p-2.5 rounded-xl bg-gradient-to-r from-chat-accent to-chat-accent-glow text-white disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-chat-accent/25 transition-all duration-200 active:scale-95"
            aria-label="Send message"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>

        {/* Helper text */}
        <p className="text-center text-xs text-chat-muted mt-3">
          Press <kbd className="px-1.5 py-0.5 rounded bg-chat-elevated text-chat-text-secondary">Enter</kbd> to send, <kbd className="px-1.5 py-0.5 rounded bg-chat-elevated text-chat-text-secondary">Shift + Enter</kbd> for new line
        </p>
      </div>
    );
  }
);
