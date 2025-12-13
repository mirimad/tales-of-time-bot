import { ChatContainer } from "@/components/chat/ChatContainer";

export default function Home() {
  return (
    <main className="relative h-screen w-screen overflow-hidden noise-overlay">
      {/* Background gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-chat-bg via-chat-surface/50 to-chat-bg" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-chat-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-chat-accent/3 rounded-full blur-3xl" />

      {/* Main content */}
      <div className="relative z-10 h-full">
        <ChatContainer />
      </div>
    </main>
  );
}


