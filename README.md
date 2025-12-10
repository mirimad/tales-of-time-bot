# Tales of Time Bot

A beautiful chat UI built with Next.js 14 and Tailwind CSS, featuring a mystical time-traveler theme.

## Features

- 🎨 Modern dark theme with warm accent colors
- ✨ Smooth animations and transitions
- 📱 Responsive design
- 🧩 Well-organized component architecture
- ⌨️ Keyboard shortcuts support

## Component Structure

```
src/
├── app/
│   ├── globals.css      # Global styles & Tailwind directives
│   ├── layout.tsx       # Root layout with fonts
│   └── page.tsx         # Main page
├── components/
│   └── chat/
│       ├── index.ts          # Barrel exports
│       ├── ChatContainer.tsx # Main chat wrapper & state management
│       ├── ChatHeader.tsx    # Header with branding & actions
│       ├── ChatInput.tsx     # Message input with auto-resize
│       ├── Message.tsx       # Individual message component
│       ├── MessageList.tsx   # Scrollable message container
│       └── TypingIndicator.tsx # Bot typing animation
└── types/
    └── chat.ts          # TypeScript interfaces
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the chat UI.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Fonts**: Crimson Pro & JetBrains Mono

