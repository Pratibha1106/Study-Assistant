import { StudySet, StudySetSchema, GenerateError, StudyMode } from "@/types/study";

export type ParseResult =
  | { ok: true; data: StudySet }
  | { ok: false; error: GenerateError };

/**
 * Turns raw model text into a validated StudySet, or a typed error
 * describing exactly how it failed. This is the boundary the app treats
 * as "untrusted input" — nothing past this function assumes the model
 * behaved.
 */
export function parseStudySet(raw: string, expectedMode: StudyMode): ParseResult {
  const trimmed = raw.trim();

  if (!trimmed) {
    return {
      ok: false,
      error: { kind: "empty", message: "The model returned an empty response." },
    };
  }

  const candidate = extractJsonCandidate(trimmed);

  let json: unknown;
  try {
    json = JSON.parse(candidate);
  } catch {
    return {
      ok: false,
      error: {
        kind: "bad_json",
        message: "The model's response wasn't valid JSON.",
        raw: trimmed.slice(0, 500),
      },
    };
  }

  const parsed = StudySetSchema.safeParse(json);
  if (!parsed.success) {
    return {
      ok: false,
      error: {
        kind: "bad_shape",
        message: describeShapeError(json, expectedMode),
        raw: trimmed.slice(0, 500),
      },
    };
  }

  if (parsed.data.mode !== expectedMode) {
    return {
      ok: false,
      error: {
        kind: "bad_shape",
        message: `Expected a "${expectedMode}" response but the model returned "${parsed.data.mode}".`,
        raw: trimmed.slice(0, 500),
      },
    };
  }

  return { ok: true, data: parsed.data };
}

/**
 * Models frequently wrap JSON in ```json fences or add a stray sentence
 * before/after. Strip fences and, failing that, grab the outermost
 * balanced {...} block before giving up.
 */
function extractJsonCandidate(text: string): string {
  const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch) return fenceMatch[1].trim();

  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start !== -1 && end !== -1 && end > start) {
    return text.slice(start, end + 1);
  }
  return text;
}

function describeShapeError(json: unknown, expectedMode: StudyMode): string {
  if (typeof json !== "object" || json === null) {
    return "The model's response wasn't a JSON object.";
  }
  const mode = (json as Record<string, unknown>).mode;
  if (!mode) {
    return `The response was missing a "mode" field (expected "${expectedMode}").`;
  }
  return `The response's fields didn't match what the ${expectedMode} format requires.`;
}
