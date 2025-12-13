"use client";

import { useState } from "react";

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

interface EvalSummary {
  totalTests: number;
  modelResults: {
    model: ModelProvider;
    accuracy: number;
    avgLatency: number;
    hallucinationCount: number;
  }[];
}

export default function EvalPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<EvalResult[]>([]);
  const [summary, setSummary] = useState<EvalSummary | null>(null);
  const [selectedModels, setSelectedModels] = useState<ModelProvider[]>(["openai"]);
  const [error, setError] = useState<string | null>(null);

  const runEvaluation = async () => {
    setIsRunning(true);
    setError(null);
    setResults([]);
    setSummary(null);

    try {
      const response = await fetch("/api/eval", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ models: selectedModels }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Evaluation failed");
      }

      setResults(data.results);
      setSummary(data.summary);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsRunning(false);
    }
  };

  const toggleModel = (model: ModelProvider) => {
    setSelectedModels((prev) =>
      prev.includes(model)
        ? prev.filter((m) => m !== model)
        : [...prev, model]
    );
  };

  return (
    <main className="min-h-screen bg-chat-bg text-chat-text p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold gradient-text">Model Evaluation</h1>
            <p className="text-chat-text-secondary mt-1">
              Compare LLM responses across different providers
            </p>
          </div>
          <a
            href="/"
            className="px-4 py-2 rounded-lg bg-chat-elevated border border-chat-border text-sm text-chat-text-secondary hover:text-chat-text hover:border-chat-accent/50 transition-all"
          >
            ← Back to Chat
          </a>
        </div>

        {/* Model Selection */}
        <div className="mb-6 p-4 rounded-xl bg-chat-surface border border-chat-border/50">
          <h2 className="text-sm font-medium text-chat-text-secondary mb-3">Select Models to Evaluate</h2>
          <div className="flex gap-3">
            {(["openai", "deepseek"] as ModelProvider[]).map((model) => (
              <button
                key={model}
                onClick={() => toggleModel(model)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                  selectedModels.includes(model)
                    ? "bg-chat-accent text-white"
                    : "bg-chat-elevated text-chat-text-secondary hover:text-chat-text border border-chat-border"
                }`}
              >
                <span>
                  {model === "openai" && "🟢"}
                  {model === "deepseek" && "🔵"}
                </span>
                {model === "openai" && "GPT-4o-mini"}
                {model === "deepseek" && "DeepSeek V3"}
              </button>
            ))}
          </div>
        </div>

        {/* Run Button */}
        <button
          onClick={runEvaluation}
          disabled={isRunning || selectedModels.length === 0}
          className="mb-8 px-6 py-3 rounded-lg bg-gradient-to-r from-chat-accent to-chat-accent-glow text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-chat-accent/25 transition-all flex items-center gap-2"
        >
          {isRunning ? (
            <>
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Running Evaluation...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Run Evaluation
            </>
          )}
        </button>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
            {error}
          </div>
        )}

        {/* Summary */}
        {summary && (
          <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {summary.modelResults.map((result) => (
              <div
                key={result.model}
                className="p-4 rounded-xl bg-chat-surface border border-chat-border/50"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">
                    {result.model === "openai" && "🟢"}
                    {result.model === "deepseek" && "🔵"}
                  </span>
                  <h3 className="font-semibold text-chat-text capitalize">{result.model}</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-chat-text-secondary">Accuracy</span>
                    <span className={`font-medium ${result.accuracy >= 0.7 ? "text-emerald-400" : result.accuracy >= 0.5 ? "text-yellow-400" : "text-red-400"}`}>
                      {(result.accuracy * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-chat-text-secondary">Avg Latency</span>
                    <span className="text-chat-text font-medium">{result.avgLatency}ms</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-chat-text-secondary">Hallucinations</span>
                    <span className={`font-medium ${result.hallucinationCount === 0 ? "text-emerald-400" : "text-red-400"}`}>
                      {result.hallucinationCount}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Detailed Results */}
        {results.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-chat-text">Detailed Results</h2>

            {/* Group by test case */}
            {Array.from(new Set(results.map((r) => r.testCase.id))).map((testCaseId) => {
              const testCaseResults = results.filter((r) => r.testCase.id === testCaseId);
              const testCase = testCaseResults[0].testCase;

              return (
                <div key={testCaseId} className="rounded-xl bg-chat-surface border border-chat-border/50 overflow-hidden">
                  {/* Test Case Header */}
                  <div className="px-4 py-3 border-b border-chat-border/50 bg-chat-elevated/50">
                    <h3 className="font-medium text-chat-text">{testCase.name}</h3>
                    <p className="text-sm text-chat-text-secondary mt-1">
                      Prompt: "{testCase.prompt}"
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {testCase.checks.map((check, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-chat-surface text-xs text-chat-muted">
                          {check}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Model Results */}
                  <div className="divide-y divide-chat-border/30">
                    {testCaseResults.map((result) => (
                      <div key={result.model} className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <span>
                              {result.model === "openai" && "🟢"}
                              {result.model === "deepseek" && "🔵"}
                            </span>
                            <span className="font-medium text-chat-text capitalize">{result.model}</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm">
                            <span className={result.toolCallCorrect ? "text-emerald-400" : "text-red-400"}>
                              {result.toolCallCorrect ? "✓ Tool OK" : "✗ Tool Failed"}
                            </span>
                            <span className="text-chat-muted">{result.latency}ms</span>
                          </div>
                        </div>

                        {/* Tool Calls */}
                        {result.toolCalls.length > 0 && (
                          <div className="mb-3">
                            <p className="text-xs text-chat-muted mb-1">Tool Calls:</p>
                            <div className="flex flex-wrap gap-2">
                              {result.toolCalls.map((tc, i) => (
                                <code key={i} className="px-2 py-1 rounded bg-chat-elevated text-xs text-chat-accent">
                                  {tc.name}({JSON.stringify(tc.args)})
                                </code>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Notes */}
                        {result.notes.length > 0 && (
                          <div className="mt-2">
                            <p className="text-xs text-chat-muted mb-1">Notes:</p>
                            <ul className="space-y-0.5">
                              {result.notes.map((note, i) => (
                                <li key={i} className="text-xs text-chat-text-secondary">
                                  {note}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Response Preview */}
                        {result.response && result.response !== "[Tool calls only]" && (
                          <div className="mt-3 p-3 rounded-lg bg-chat-bg text-sm text-chat-text-secondary max-h-32 overflow-y-auto">
                            {result.response.slice(0, 300)}
                            {result.response.length > 300 && "..."}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!isRunning && results.length === 0 && !error && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-chat-elevated flex items-center justify-center">
              <svg className="w-8 h-8 text-chat-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-chat-text mb-2">Ready to Evaluate</h3>
            <p className="text-chat-text-secondary max-w-md mx-auto">
              Select the models you want to compare and click "Run Evaluation" to test how each model handles tour queries and custom trip planning.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

