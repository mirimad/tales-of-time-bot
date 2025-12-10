"use client";

import { useState, useCallback } from "react";
import { Message } from "@/types/chat";
import { ChatHeader } from "./ChatHeader";
import { MessageList } from "./MessageList";
import { ChatInput } from "./ChatInput";

const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    content: "Welcome, traveler. I am the Keeper of Tales, guardian of stories that span the ages. What tale shall we explore together?",
    sender: "bot",
    timestamp: new Date(),
  },
];

export function ChatContainer() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = useCallback((content: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponses = [
        "Ah, a fascinating choice! Let me weave you a tale from the mists of time...",
        "Your curiosity reminds me of the ancient scholars of Alexandria. They too sought wisdom in the whispers of history.",
        "In the year of the great comet, when kingdoms rose and fell like waves upon the shore, there lived a wanderer much like yourself...",
        "The chronicles speak of many such adventures. Which thread of fate would you like me to unravel?",
        "Time, dear traveler, is but a river—and we are but leaves carried upon its endless flow. What shores shall we visit?",
      ];

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: botResponses[Math.floor(Math.random() * botResponses.length)],
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  }, []);

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto">
      <ChatHeader />
      <MessageList messages={messages} isTyping={isTyping} />
      <ChatInput onSend={handleSendMessage} disabled={isTyping} />
    </div>
  );
}

