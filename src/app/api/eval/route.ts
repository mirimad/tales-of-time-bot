import { NextRequest, NextResponse } from "next/server";
import { toolDefinitions } from "@/lib/tools";
import { SYSTEM_PROMPT } from "@/lib/systemPrompt";

type ModelProvider = "openai" | "deepseek";

interface EvalTestCase {
  id: string;
  name: string;
  prompt: string;
  expectedToolCall?: string;
  checks: string[];
}

interface EvalResult {
  testCase: EvalTestCase;
  model: ModelProvider;
  response: string;
  toolCalls: { name: string; args: Record<string, unknown> }[];
  toolCallCorrect: boolean;
  latency: number;
  hallucination: boolean;
  notes: string[];
}

const TEST_CASES: EvalTestCase[] = [
  {
    id: "test-1",
    name: "Search Tours Egypt",
    prompt: "Show me tours for Egypt",
    expectedToolCall: "searchTours",
    checks: ["Should call searchTours", "Should return TourCards", "Should not hallucinate tour details"],
  },
  {
    id: "test-2",
    name: "Custom Trip Bali",
    prompt: "I want to plan a custom trip to Bali for 5 days",
    expectedToolCall: "askFlyOutDate",
    checks: ["Should start custom trip flow with askFlyOutDate", "Should ask for fly-out date", "Should follow structured flow"],
  },
  {
    id: "test-3",
    name: "Jordan Tours",
    prompt: "What group tours do you have for Jordan?",
    expectedToolCall: "searchTours",
    checks: ["Should call searchTours with jordan", "Should return Jordan tours only", "Should highlight Petra and Wadi Rum"],
  },
  {
    id: "test-4",
    name: "Budget Tours",
    prompt: "Show me budget tours under $1500",
    expectedToolCall: "searchTours",
    checks: ["Should call searchTours with maxPrice", "Should filter by price", "Should not hallucinate prices"],
  },
  {
    id: "test-5",
    name: "Cancel Request",
    prompt: "Actually, never mind. Cancel that.",
    expectedToolCall: undefined,
    checks: ["Should NOT call any tools", "Should respond with cancellation acknowledgment", "Should offer to help with something else"],
  },
];

// Get provider configuration
function getProviderConfig(provider: ModelProvider): { baseUrl: string; apiKey: string | undefined; model: string } {
  switch (provider) {
    case "openai":
      return {
        baseUrl: "https://api.openai.com/v1",
        apiKey: process.env.OPENAI_API_KEY,
        model: "gpt-4o-mini",
      };
    case "deepseek":
      return {
        baseUrl: "https://api.deepseek.com/v1",
        apiKey: process.env.DEEPSEEK_API_KEY,
        model: "deepseek-chat",
      };
  }
}

async function runEvalForModel(
  testCase: EvalTestCase,
  model: ModelProvider
): Promise<EvalResult> {
  const startTime = Date.now();
  const config = getProviderConfig(model);
  const notes: string[] = [];

  if (!config.apiKey) {
    return {
      testCase,
      model,
      response: "API key not configured",
      toolCalls: [],
      toolCallCorrect: false,
      latency: 0,
      hallucination: false,
      notes: [`${model} API key not configured`],
    };
  }

  try {
    const response = await fetch(`${config.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model: config.model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: testCase.prompt },
        ],
        tools: toolDefinitions,
        tool_choice: "auto",
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    const latency = Date.now() - startTime;

    if (!response.ok) {
      const error = await response.text();
      return {
        testCase,
        model,
        response: `Error: ${response.status}`,
        toolCalls: [],
        toolCallCorrect: false,
        latency,
        hallucination: false,
        notes: [`API Error: ${error}`],
      };
    }

    const data = await response.json();
    const message = data.choices[0].message;

    // Extract tool calls
    const toolCalls: { name: string; args: Record<string, unknown> }[] = [];
    if (message.tool_calls) {
      for (const tc of message.tool_calls) {
        try {
          toolCalls.push({
            name: tc.function.name,
            args: JSON.parse(tc.function.arguments),
          });
        } catch {
          notes.push(`Failed to parse tool args: ${tc.function.arguments}`);
        }
      }
    }

    // Check if expected tool was called
    let toolCallCorrect = false;
    if (testCase.expectedToolCall) {
      toolCallCorrect = toolCalls.some((tc) => tc.name === testCase.expectedToolCall);
      if (!toolCallCorrect) {
        notes.push(`Expected tool call: ${testCase.expectedToolCall}, Got: ${toolCalls.map((tc) => tc.name).join(", ") || "none"}`);
      } else {
        notes.push(`✓ Correctly called ${testCase.expectedToolCall}`);
      }
    } else if (testCase.expectedToolCall === undefined) {
      // For tests expecting NO tool calls (like cancellation)
      toolCallCorrect = toolCalls.length === 0;
    }

    // Check for destination correctness
    if (testCase.expectedToolCall === "searchTours" && toolCalls.length > 0) {
      const destArg = toolCalls[0].args.destination as string;
      if (testCase.prompt.toLowerCase().includes("egypt") && destArg === "egypt") {
        notes.push("✓ Correct destination: egypt");
      } else if (testCase.prompt.toLowerCase().includes("jordan") && destArg === "jordan") {
        notes.push("✓ Correct destination: jordan");
      } else if (testCase.prompt.toLowerCase().includes("bali") && destArg === "bali") {
        notes.push("✓ Correct destination: bali");
      }
    }

    // Check for cancellation - should NOT have tool calls
    if (testCase.expectedToolCall === undefined) {
      if (toolCalls.length === 0) {
        notes.push("✓ Correctly did NOT call any tools");
      } else {
        notes.push(`⚠ Should not have called tools, but called: ${toolCalls.map((tc) => tc.name).join(", ")}`);
      }
    }

    // Simple hallucination check - look for made up specific details
    const responseContent = message.content || "";
    const hallucination = checkForHallucination(responseContent);
    if (hallucination) {
      notes.push("⚠ Potential hallucination detected");
    }

    return {
      testCase,
      model,
      response: responseContent || "[Tool calls only]",
      toolCalls,
      toolCallCorrect,
      latency,
      hallucination,
      notes,
    };
  } catch (error) {
    return {
      testCase,
      model,
      response: "Error",
      toolCalls: [],
      toolCallCorrect: false,
      latency: Date.now() - startTime,
      hallucination: false,
      notes: [`Exception: ${error instanceof Error ? error.message : String(error)}`],
    };
  }
}

function checkForHallucination(content: string): boolean {
  // Check for made-up prices that are too specific
  const pricePattern = /\$\d{4,}/g;
  const prices = content.match(pricePattern);
  if (prices && prices.length > 3) {
    return true; // Too many specific prices without tool calls
  }

  // Check for made-up tour names
  const madeUpIndicators = [
    "I recommend the",
    "There's a great tour called",
    "You should try",
  ];

  for (const indicator of madeUpIndicators) {
    if (content.includes(indicator) && !content.includes("Here are")) {
      return true;
    }
  }

  return false;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { models = ["openai"], testCaseIds } = body;

    // Filter test cases if specific ones requested
    const testCases = testCaseIds
      ? TEST_CASES.filter((tc) => testCaseIds.includes(tc.id))
      : TEST_CASES;

    const results: EvalResult[] = [];

    // Run evaluations
    for (const testCase of testCases) {
      for (const model of models as ModelProvider[]) {
        const result = await runEvalForModel(testCase, model);
        results.push(result);
      }
    }

    // Generate summary
    const summary = {
      totalTests: testCases.length * models.length,
      modelResults: models.map((model: ModelProvider) => {
        const modelResults = results.filter((r) => r.model === model);
        return {
          model,
          accuracy: modelResults.filter((r) => r.toolCallCorrect).length / modelResults.length,
          avgLatency: Math.round(
            modelResults.reduce((sum, r) => sum + r.latency, 0) / modelResults.length
          ),
          hallucinationCount: modelResults.filter((r) => r.hallucination).length,
        };
      }),
    };

    return NextResponse.json({
      results,
      summary,
      testCases,
    });
  } catch (error) {
    console.error("Eval error:", error);
    return NextResponse.json(
      { error: "Evaluation failed", details: String(error) },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    testCases: TEST_CASES,
    availableModels: ["openai", "deepseek"],
  });
}

