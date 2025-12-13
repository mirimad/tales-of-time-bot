import { NextRequest, NextResponse } from "next/server";
import { toolDefinitions, executeTool } from "@/lib/tools";
import { SYSTEM_PROMPT } from "@/lib/systemPrompt";

// Model configurations
const MODEL_CONFIGS = {
  openai: {
    baseUrl: "https://api.openai.com/v1",
    model: "gpt-4o-mini",
    apiKey: process.env.OPENAI_API_KEY,
  },
  deepseek: {
    baseUrl: "https://api.deepseek.com/v1",
    model: "deepseek-chat",
    apiKey: process.env.DEEPSEEK_API_KEY,
  },
};

interface ChatMessage {
  role: "system" | "user" | "assistant" | "tool";
  content: string;
  tool_calls?: Array<{
    id: string;
    type: "function";
    function: { name: string; arguments: string };
  }>;
  tool_call_id?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages, model = "openai" } = body;

    const config = MODEL_CONFIGS[model as keyof typeof MODEL_CONFIGS];
    if (!config) {
      return NextResponse.json({ error: "Invalid model" }, { status: 400 });
    }

    if (!config.apiKey) {
      return NextResponse.json(
        { error: `API key not configured for ${model}` },
        { status: 500 }
      );
    }

    // Build conversation history
    const conversationMessages: ChatMessage[] = [
      { role: "system", content: SYSTEM_PROMPT },
      ...messages.map(
        (m: { sender: string; content: string }) =>
          ({
            role: m.sender === "user" ? "user" : "assistant",
            content: m.content,
          }) as ChatMessage
      ),
    ];

    // Initial LLM call
    let response = await callLLM(config, conversationMessages);
    let assistantMessage = response.choices[0].message;

    const toolResults: Array<{
      type: string;
      data: unknown;
      meta?: Record<string, unknown>;
    }> = [];

    // Handle tool calls (with loop for multiple rounds)
    let iterations = 0;
    const maxIterations = 5;

    while (assistantMessage.tool_calls && iterations < maxIterations) {
      iterations++;

      // Add assistant message with tool calls to conversation
      conversationMessages.push({
        role: "assistant",
        content: assistantMessage.content || "",
        tool_calls: assistantMessage.tool_calls,
      });

      // Execute each tool call
      for (const toolCall of assistantMessage.tool_calls) {
        const args = JSON.parse(toolCall.function.arguments);
        const result = executeTool(toolCall.function.name, args);

        toolResults.push(result);

        // Add tool result to conversation
        conversationMessages.push({
          role: "tool",
          tool_call_id: toolCall.id,
          content: JSON.stringify(result),
        });
      }

      // Call LLM again with tool results
      response = await callLLM(config, conversationMessages);
      assistantMessage = response.choices[0].message;
    }

    return NextResponse.json({
      content: assistantMessage.content || "",
      toolResults: toolResults.length > 0 ? toolResults : undefined,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to process chat message" },
      { status: 500 }
    );
  }
}

async function callLLM(
  config: { baseUrl: string; model: string; apiKey: string | undefined },
  messages: ChatMessage[]
) {
  const response = await fetch(`${config.baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      messages,
      tools: toolDefinitions,
      tool_choice: "auto",
      temperature: 0.7,
      max_tokens: 1000,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`LLM API error: ${response.status} - ${errorText}`);
  }

  return response.json();
}
