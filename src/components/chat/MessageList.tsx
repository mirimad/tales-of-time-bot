"use client";

import { useEffect, useRef } from "react";
import { Message as MessageType } from "@/types/chat";
import { Message } from "./Message";
import { TypingIndicator } from "./TypingIndicator";

interface MessageListProps {
  messages: MessageType[];
  isTyping: boolean;
}

export function MessageList({ messages, isTyping }: MessageListProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-auto px-6 py-6 space-y-1 scroll-smooth"
    >
      {/* Welcome decoration */}
      {messages.length === 1 && (
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-chat-elevated/50 border border-chat-border/30">
            <span className="text-chat-accent">✦</span>
            <span className="text-sm text-chat-text-secondary">
              Begin your journey through time
            </span>
            <span className="text-chat-accent">✦</span>
          </div>
        </div>
      )}

      {/* Messages */}
      {messages.map((message, index) => (
        <Message
          key={message.id}
          message={message}
          isLatest={index === messages.length - 1}
        />
      ))}

      {/* Typing indicator */}
      {isTyping && <TypingIndicator />}
    </div>
  );
}

