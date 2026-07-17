"use client";

import { useCallback, useRef, useState } from "react";
import { GenerateError, GenerateStatus, StudyMode, StudySet } from "@/types/study";

interface UseGenerateResult {
  status: GenerateStatus;
  data: StudySet | null;
  error: GenerateError | null;
  generate: (input: string, mode: StudyMode) => void;
  reset: () => void;
}

/**
 * newer request starts before an older one resolves, the older one's
 * result is dropped even if it eventually returns — so a slow first
 * response can never overwrite a fresher one on screen. The in-flight
 * request is also aborted via AbortController when superseded.
 */

import { useHistory } from "./useHistory";

export function useGenerate(): UseGenerateResult {
  const [status, setStatus] = useState<GenerateStatus>("idle");
  const [data, setData] = useState<StudySet | null>(null);
  const [error, setError] = useState<GenerateError | null>(null);
  const { addHistory } = useHistory();

  const requestIdRef = useRef(0);
  const controllerRef = useRef<AbortController | null>(null);

  const generate = useCallback((input: string, mode: StudyMode) => {
    const trimmed = input.trim();
    if (!trimmed) {
      setStatus("error");
      setError({ kind: "empty", message: "Type or paste something first." });
      return;
    }

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    const thisRequestId = ++requestIdRef.current;

    setStatus("loading");
    setError(null);

    (async () => {
      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ input: trimmed, mode }),
          signal: controller.signal,
        });

        if (thisRequestId !== requestIdRef.current) return; // superseded

        const json = await res.json().catch(() => null);

        if (!res.ok || !json?.data) {
          const err: GenerateError = json?.error ?? {
            kind: "server",
            message: `Request failed (${res.status}).`,
          };
          setStatus("error");
          setError(err);
          return;
        }

        const successData = json.data as StudySet;
        setData(successData);
        addHistory(successData);
        setStatus("success");
      } catch (err) {
        if (thisRequestId !== requestIdRef.current) return; // superseded / aborted on purpose
        if (err instanceof DOMException && err.name === "AbortError") {
          setStatus("error");
          setError({ kind: "aborted", message: "Request cancelled." });
          return;
        }
        setStatus("error");
        setError({ kind: "network", message: "Network error — check your connection and try again." });
      }
    })();
  }, []);

  const reset = useCallback(() => {
    controllerRef.current?.abort();
    requestIdRef.current++;
    setStatus("idle");
    setData(null);
    setError(null);
  }, []);

  return { status, data, error, generate, reset };
}
