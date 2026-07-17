"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { StudyMode } from "@/types/study";
import { Button } from "@/components/ui/Button";
import { ModeTabs } from "@/components/ModeTabs";

const MAX_CHARS = 6000;

const SAMPLES = [
  {
    label: "Cell biology",
    text: "Mitochondria are the powerhouse of the cell, generating ATP through cellular respiration. They have a double membrane: the outer membrane is smooth, while the inner membrane is folded into cristae to increase surface area. Mitochondria contain their own DNA (mtDNA), which is circular and inherited maternally. The process of ATP production, called oxidative phosphorylation, occurs across the inner membrane via the electron transport chain and ATP synthase.",
  },
  {
    label: "French Revolution",
    text: "The French Revolution began in 1789, driven by financial crisis, food shortages, and Enlightenment ideas about equality. The storming of the Bastille on July 14, 1789 became a symbol of the uprising. The monarchy was abolished in 1792, and King Louis XVI was executed in January 1793. The Reign of Terror, led by Robespierre, saw thousands executed for counter-revolutionary activity before it ended with his own execution in 1794.",
  },
];

export function InputPanel({
  mode,
  onModeChange,
  onGenerate,
  loading,
}: {
  mode: StudyMode;
  onModeChange: (m: StudyMode) => void;
  onGenerate: (text: string) => void;
  loading: boolean;
}) {
  const [text, setText] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onGenerate(text);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-card-border bg-card p-1.5 shadow-sm">
      <div className="ruled-paper rounded-[20px] px-5 pb-4 pt-5 sm:px-6">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
          placeholder="Paste your notes, or just describe a topic — e.g. “the water cycle” or “WWII causes and timeline”…"
          rows={6}
          maxLength={MAX_CHARS}
          className="focus-ring w-full resize-none bg-transparent font-body text-[15px] leading-[28px] text-ink placeholder:text-ink-muted/70"
        />
        <div className="mt-1 flex justify-end">
          <span className="font-mono-ui text-xs text-ink-muted">
            {text.length}/{MAX_CHARS}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-card-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <ModeTabs value={mode} onChange={onModeChange} disabled={loading} />
          <div className="hidden h-5 w-px bg-card-border sm:block" />
          <div className="flex flex-wrap gap-1.5">
            {SAMPLES.map((s) => (
              <button
                key={s.label}
                type="button"
                disabled={loading}
                onClick={() => setText(s.text)}
                className="focus-ring rounded-full border border-card-border px-3 py-1 text-xs text-ink-muted transition-colors hover:text-ink disabled:opacity-50"
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <Button type="submit" loading={loading} disabled={!text.trim()}>
          <Sparkles size={14} />
          {loading ? "Generating…" : `Generate ${mode === "flashcards" ? "flashcards" : "quiz"}`}
        </Button>
      </div>
    </form>
  );
}
