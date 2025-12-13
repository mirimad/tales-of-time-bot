"use client";

import { ModelProvider } from "@/types/chat";

interface ChatHeaderProps {
  selectedModel: ModelProvider;
  onModelChange: (model: ModelProvider) => void;
}

const modelOptions: { value: ModelProvider; label: string; icon: string }[] = [
  { value: "openai", label: "GPT-4o-mini", icon: "🟢" },
  { value: "deepseek", label: "DeepSeek V3", icon: "🔵" },
];

export function ChatHeader({ selectedModel, onModelChange }: ChatHeaderProps) {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-chat-border/50 bg-chat-surface/50 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        {/* Logo/Icon */}
        <div className="relative">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-chat-accent to-chat-accent-glow flex items-center justify-center shadow-lg">
            <span className="text-xl">✈️</span>
          </div>
          {/* Status indicator */}
          <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-chat-bg" />
        </div>

        {/* Title & Status */}
        <div>
          <h1 className="text-lg font-semibold tracking-wide">
            <span className="gradient-text">Trip Planner</span>
          </h1>
          <p className="text-xs text-chat-text-secondary">
            Egypt • Jordan • Bali
          </p>
        </div>
      </div>

      {/* Model Selector */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-chat-elevated border border-chat-border/50">
          {modelOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => onModelChange(option.value)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 ${
                selectedModel === option.value
                  ? "bg-chat-accent text-white shadow-sm"
                  : "text-chat-text-secondary hover:text-chat-text hover:bg-chat-surface"
              }`}
              title={option.label}
            >
              <span>{option.icon}</span>
              <span className="hidden sm:inline">{option.label}</span>
            </button>
          ))}
        </div>

        {/* PRD Link */}
        <a
          href="/prd"
          className="p-2 rounded-lg text-chat-muted hover:text-chat-text hover:bg-chat-elevated transition-all"
          title="View PRD"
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
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </a>

        {/* Eval Link */}
        <a
          href="/eval"
          className="p-2 rounded-lg text-chat-muted hover:text-chat-text hover:bg-chat-elevated transition-all"
          title="View Eval"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </a>
      </div>
    </header>
  );
}
