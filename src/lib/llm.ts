import { buildMockResponse } from "@/lib/mockData";
import { StudyMode } from "@/types/study";

/**
 * Server-only LLM caller. Never import this from a client component —
 * the API key must stay on the server (route.ts is the only caller).
 *
 * Supports any OpenAI-compatible chat-completions endpoint (OpenAI, Groq,
 * OpenRouter, a local Ollama server) via LLM_PROVIDER=openai-compatible,
 * plus a dedicated branch for Gemini's API shape.
 *
 * If no API key is configured, falls back to a local mock generator so
 * `npm run dev` works out of the box for review. This is a dev
 * convenience only — swap in a real key before treating this as meeting
 * the "real LLM API" requirement.
 */

const PROVIDER = process.env.LLM_PROVIDER ?? "mock";
const API_KEY = process.env.LLM_API_KEY;
const MODEL = process.env.LLM_MODEL ?? "gpt-4o-mini";
const BASE_URL = process.env.LLM_BASE_URL ?? "https://api.openai.com/v1";

const REQUEST_TIMEOUT_MS = 25_000;

export class LLMTimeoutError extends Error {
  constructor() {
    super("The model took too long to respond.");
    this.name = "LLMTimeoutError";
  }
}

export class LLMServerError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "LLMServerError";
    this.status = status;
  }
}

export async function callLLM(prompt: string, mode: StudyMode): Promise<string> {
  if (PROVIDER === "mock" || !API_KEY) {
    return buildMockResponse(prompt, mode);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    if (PROVIDER === "gemini") {
      return await callGemini(prompt, controller.signal);
    }
    return await callOpenAICompatible(prompt, controller.signal);
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new LLMTimeoutError();
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

async function callOpenAICompatible(prompt: string, signal: AbortSignal): Promise<string> {
  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      response_format: { type: "json_object" },
    }),
    signal,
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new LLMServerError(`Upstream model provider returned an error: ${body.slice(0, 300)}`, res.status);
  }

  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (typeof text !== "string" || !text.trim()) {
    throw new LLMServerError("Model returned an empty response.");
  }
  return text;
}

async function callGemini(prompt: string, signal: AbortSignal): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.4, responseMimeType: "application/json" },
    }),
    signal,
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new LLMServerError(`Upstream model provider returned an error: ${body.slice(0, 300)}`, res.status);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (typeof text !== "string" || !text.trim()) {
    throw new LLMServerError("Model returned an empty response.");
  }
  return text;
}
