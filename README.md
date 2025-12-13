# Tourism Trip Planner Chatbot

A demo-level chatbot for exploring and planning trips to **Egypt**, **Jordan**, and **Bali**. Built with Next.js 14, Tailwind CSS, and multiple LLM integrations.

## Features

- 🗺️ **Group Tours** - Browse curated group tours with detailed itineraries
- ✈️ **Custom Trip Planning** - Build your own trip with flights, hotels, and activities
- 🤖 **Multi-LLM Support** - Switch between GPT-4.1, Llama 3.3, and DeepSeek
- 📊 **Model Evaluation** - Compare LLM responses with built-in evaluation tools
- 💳 **Checkout Simulation** - Demo booking flow with confirmation

## Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Backend**: Next.js API Routes
- **Styling**: Tailwind CSS
- **LLM Integration**: OpenAI, Groq (Llama), DeepSeek
- **Language**: TypeScript

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── chat/route.ts     # Chat API with LLM integration
│   │   └── eval/route.ts     # Evaluation API
│   ├── eval/page.tsx         # Evaluation UI
│   ├── prd/page.tsx          # PRD documentation
│   └── page.tsx              # Main chat page
├── components/
│   ├── cards/                # TourCard, FlightCard, HotelCard, ActivityCard, CheckoutModal
│   └── chat/                 # ChatContainer, Message, ChatInput, etc.
├── data/                     # Static data for tours, flights, hotels, activities
├── lib/
│   └── tools.ts              # LLM tool definitions and execution
└── types/
    └── chat.ts               # TypeScript interfaces
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm
- API keys for LLM providers

### Installation

```bash
# Install dependencies
npm install

# Create .env.local file with your API keys
cp .env.example .env.local

# Edit .env.local with your keys:
# OPENAI_API_KEY=sk-...
# GROQ_API_KEY=gsk_...
# DEEPSEEK_API_KEY=sk-...

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the chatbot.

## Pages

- `/` - Main chat interface
- `/prd` - Product Requirements Document
- `/eval` - Model evaluation dashboard

## LLM Tool Functions

The chatbot uses function calling with these tools:

- `getGroupTours(destination)` - Fetch group tours for a destination
- `getCustomFlights(destination)` - Fetch flight options
- `getCustomHotels(destination)` - Fetch hotel options
- `getActivities(destination)` - Fetch activities and experiences
- `createItinerarySummary(...)` - Generate trip summary
- `initiateBooking(...)` - Start checkout flow

## Evaluation

The evaluation system tests:

1. **Tool Call Accuracy** - Does the model call the right tools?
2. **Latency** - Response time comparison
3. **Hallucination Detection** - Does it make up information?

Run evaluations at `/eval` to compare model performance.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Demo Limitations

This is a demo project with:
- Static data (no real API integrations)
- Simulated checkout (no real payments)
- No authentication
- No error recovery system

---

Built for the Tourism Trip Planner trial assignment.
