import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { buildPrompt } from "@/lib/prompt";
import { callLLM, LLMServerError, LLMTimeoutError } from "@/lib/llm";
import { parseStudySet } from "@/lib/validateResponse";

export const runtime = "nodejs";
export const maxDuration = 30;

const RequestSchema = z.object({
  input: z.string().min(1).max(10000), // bump max characters a bit
  mode: z.enum(["flashcards", "quiz", "summary", "revision", "cheatsheet", "mindmap", "questions", "concepts"]),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: { kind: "bad_json", message: "Malformed request body." } }, { status: 400 });
  }

  const parsedBody = RequestSchema.safeParse(body);
  if (!parsedBody.success) {
    return NextResponse.json(
      { error: { kind: "bad_shape", message: "Missing or invalid input/mode." } },
      { status: 400 },
    );
  }

  const { input, mode } = parsedBody.data;
  const prompt = buildPrompt(input, mode);

  const MAX_RETRIES = 3;
  let attempt = 1;

  while (true) {
    try {
      const raw = await callLLM(prompt, mode);
      const result = parseStudySet(raw, mode);
      
      if (result.ok) {
        return NextResponse.json({ data: result.data });
      }

      if (attempt >= MAX_RETRIES) {
        return NextResponse.json({ error: result.error }, { status: 422 });
      }
    } catch (err) {
      if (attempt >= MAX_RETRIES) {
        if (err instanceof LLMTimeoutError) {
          return NextResponse.json({ error: { kind: "timeout", message: err.message } }, { status: 504 });
        }
        if (err instanceof LLMServerError) {
          return NextResponse.json(
            { error: { kind: "server", message: err.message } },
            { status: err.status ?? 502 },
          );
        }
        if (err instanceof Error && err.message.includes("Insufficient dynamic content")) {
          return NextResponse.json(
            { error: { kind: "server", message: "Offline bank empty for this topic. Add an API key or choose Python, React, OS, DBMS, Java, SQL, Machine Learning, Cyber Security, or Networks." } },
            { status: 422 },
          );
        }
        return NextResponse.json(
          { error: { kind: "network", message: "Couldn't reach the model provider." } },
          { status: 502 },
        );
      }
    }
    attempt++;
  }
}
