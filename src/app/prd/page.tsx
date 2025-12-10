export default function PRDPage() {
  return (
    <main className="min-h-screen bg-chat-bg text-chat-text overflow-y-auto">
      {/* Header */}
      <header className="sticky top-0 z-10 glass border-b border-chat-border/50">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-chat-accent to-chat-accent-glow flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-semibold gradient-text">Product Requirements</h1>
              <p className="text-xs text-chat-muted">Tourism Trip Planner Chatbot</p>
            </div>
          </div>
          <a
            href="/"
            className="px-4 py-2 rounded-lg bg-chat-elevated border border-chat-border text-sm text-chat-text-secondary hover:text-chat-text hover:border-chat-accent/50 transition-all"
          >
            ← Back to Chat
          </a>
        </div>
      </header>

      {/* Content */}
      <article className="max-w-4xl mx-auto px-6 py-10 prose prose-invert prose-orange">
        {/* Title */}
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-chat-accent/10 text-chat-accent text-sm mb-4">
            Trial Work
          </span>
          <h1 className="text-4xl font-bold mb-4">
            Tourism Trip Planner Chatbot
          </h1>
          <p className="text-chat-text-secondary text-lg">
            A demo-level chatbot for exploring and planning trips to Egypt, Jordan, and Bali
          </p>
        </div>

        {/* Section 1 */}
        <Section number="1" title="Objective">
          <p>
            Build a <Highlight>simple, demo-level chatbot</Highlight> that helps users explore and plan trips for{" "}
            <strong>Egypt, Jordan, and Bali</strong> using a combination of conversation + basic custom UI components.
          </p>
          <p>
            The chatbot should also showcase the ability to run on <Highlight>multiple LLMs</Highlight> (e.g., GPT-4.1 + Llama3/DeepSeek V3)
            and compare their behavior using a small evaluation script.
          </p>
          <p>
            The final output must be <strong>web-accessible</strong>, with a <strong>checkout modal</strong> simulation
            to demonstrate a booking flow.
          </p>
          <InfoBox>
            This is <em>not</em> production and should fit <strong>maximum ~3 days part-time effort</strong>.
          </InfoBox>
        </Section>

        {/* Section 2 */}
        <Section number="2" title="Scope (What will be built)">
          <SubSection title="A. Chatbot Core">
            <p>The chatbot supports two experiences:</p>

            <h4 className="text-chat-accent mt-6 mb-3">1. Group Tours (Static Data)</h4>
            <p>The bot must respond to prompts like:</p>
            <Quote>"Show me group tours for Egypt"</Quote>
            <p>and return <strong>static, predefined tour cards</strong> containing:</p>
            <CheckList items={["Title", "Dates", "Price", "Highlights", '"View details" button']} />
            <p className="mt-4">When clicked, show:</p>
            <CheckList items={["Simple itinerary", "What's included", '"Book Now" button']} />

            <h4 className="text-chat-accent mt-6 mb-3">2. Custom Trip Planning (Simple Flow)</h4>
            <p>The bot must collect:</p>
            <CheckList items={["Destination", "Dates", "Number of travelers", "Budget"]} />
            <p className="mt-4">And then show <strong>static options</strong>:</p>
            <CheckList items={["2–3 flight cards", "2–3 hotel cards", "3–5 activities"]} />
            <p className="mt-4">
              User can select options → bot generates a <Highlight>draft itinerary summary</Highlight>.
            </p>
          </SubSection>

          <SubSection title="B. Custom Components">
            <p>Very lightweight versions of:</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-4">
              <ComponentBadge name="TourCard" />
              <ComponentBadge name="FlightCard" />
              <ComponentBadge name="HotelCard" />
              <ComponentBadge name="ActivityCard" />
              <ComponentBadge name="CheckoutModal" />
            </div>
            <p>These should render directly inside the chat UI (similar to message bubbles).</p>
          </SubSection>

          <SubSection title="C. Checkout Simulation">
            <p>A modal should appear inside the chat window.</p>
            <p><strong>Form fields:</strong></p>
            <CheckList items={["Name", "Email"]} />
            <p className="mt-4"><strong>On submit:</strong></p>
            <CheckList items={["Simulate payment success", "Return Booking #TRIAL-1234"]} />
          </SubSection>

          <SubSection title="D. Model Switching">
            <p>User can switch between:</p>
            <div className="flex gap-3 my-4">
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 text-sm border border-emerald-500/20">
                Model A: GPT-4.1
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-400 text-sm border border-blue-500/20">
                Model B: Llama 3 / DeepSeek V3
              </span>
            </div>
            <p>This showcases the assignment requirement of <Highlight>LLM-agnostic tool design</Highlight>.</p>
          </SubSection>
        </Section>

        {/* Section 3 */}
        <Section number="3" title="Evaluations (Small + Simple)">
          <p>A minimal evaluation script comparing the two models:</p>

          <SubSection title="Test Cases">
            <div className="space-y-4">
              <TestCase
                number={1}
                prompt="Show me tours for Egypt"
                checks={["Do we get 2–3 TourCards?", "Does it hallucinate?"]}
              />
              <TestCase
                number={2}
                prompt="Plan a custom trip to Bali for 5 days"
                checks={["Does it follow the flow?", "Do both models respond similarly?"]}
              />
              <TestCase
                number={3}
                prompt="Tool call validation"
                checks={['Did the model correctly call the "getGroupTours" tool?', "Did it format the payload properly?"]}
              />
            </div>
          </SubSection>

          <SubSection title="Output Format">
            <p>A simple JSON or markdown table comparing:</p>
            <div className="grid grid-cols-2 gap-2 my-4">
              <MetricBadge name="accuracy" />
              <MetricBadge name="latency" />
              <MetricBadge name="tool-call correctness" />
              <MetricBadge name="hallucination presence" />
            </div>
            <p>This keeps it small but meaningful.</p>
          </SubSection>
        </Section>

        {/* Section 4 */}
        <Section number="4" title="Non-Goals (Out of Scope)">
          <p>To keep work within 3 days:</p>
          <div className="grid grid-cols-2 gap-2 my-4">
            <OutOfScope text="No real payments" />
            <OutOfScope text="No real admin panel" />
            <OutOfScope text="No authentication" />
            <OutOfScope text="No error recovery system" />
          </div>
          <InfoBox>
            The trial is about <strong>execution + communication</strong>, not completeness.
          </InfoBox>
        </Section>

        {/* Section 5 */}
        <Section number="5" title="Tech Stack">
          <div className="grid gap-3 my-4">
            <TechItem label="Frontend" value="Next.js (App Router)" />
            <TechItem label="Backend" value="Next.js API Routes" />
            <TechItem label="LLM Integration" value="OpenAI, Groq, or DeepSeek" />
            <TechItem label="Eval" value="Built-in Next.js page/API for running evaluations" />
          </div>
          <p>Everything must be on <strong>GitHub</strong>.</p>
        </Section>

      </article>

      {/* Footer */}
      <footer className="border-t border-chat-border/50 py-8 mt-10">
        <div className="max-w-4xl mx-auto px-6 text-center text-chat-muted text-sm">
          <p>Tourism Trip Planner Chatbot • Trial Work PRD</p>
        </div>
      </footer>
    </main>
  );
}

// Helper Components

function Section({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-4">
        <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-chat-accent/10 text-chat-accent flex items-center justify-center text-sm font-bold">
          {number}
        </span>
        <h2 className="text-2xl font-bold text-chat-text m-0">{title}</h2>
      </div>
      <div className="pl-11 text-chat-text-secondary leading-relaxed">
        {children}
      </div>
    </section>
  );
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6 mb-4">
      <h3 className="text-lg font-semibold text-chat-text mb-3">{title}</h3>
      {children}
    </div>
  );
}

function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-1.5 py-0.5 rounded bg-chat-accent/10 text-chat-accent">
      {children}
    </span>
  );
}

function InfoBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-4 p-4 rounded-lg bg-chat-elevated border border-chat-border/50 text-chat-text-secondary">
      {children}
    </div>
  );
}

function Quote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="my-3 pl-4 border-l-2 border-chat-accent/50 text-chat-text italic">
      {children}
    </blockquote>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="my-2 space-y-1">
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-chat-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function ComponentBadge({ name }: { name: string }) {
  return (
    <span className="px-3 py-2 rounded-lg bg-chat-surface border border-chat-border text-sm text-chat-text font-mono">
      {name}
    </span>
  );
}

function TestCase({ number, prompt, checks }: { number: number; prompt: string; checks: string[] }) {
  return (
    <div className="p-4 rounded-lg bg-chat-surface border border-chat-border/50">
      <div className="flex items-center gap-2 mb-2">
        <span className="w-6 h-6 rounded bg-chat-accent/20 text-chat-accent text-xs flex items-center justify-center font-bold">
          {number}
        </span>
        <span className="text-chat-text font-medium">"{prompt}"</span>
      </div>
      <div className="pl-8 text-sm text-chat-text-secondary">
        <p className="mb-1">Checks:</p>
        <ul className="space-y-0.5">
          {checks.map((check, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="text-chat-accent">→</span> {check}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MetricBadge({ name }: { name: string }) {
  return (
    <span className="px-3 py-1.5 rounded bg-purple-500/10 text-purple-400 text-sm border border-purple-500/20">
      {name}
    </span>
  );
}

function OutOfScope({ text }: { text: string }) {
  return (
    <span className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/5 text-red-400/80 text-sm border border-red-500/10">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
      {text}
    </span>
  );
}

function TechItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-chat-surface border border-chat-border/50">
      <span className="text-chat-accent font-medium">{label}</span>
      <span className="text-chat-text-secondary">{value}</span>
    </div>
  );
}


