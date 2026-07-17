"use client";

import { Layers, ListChecks } from "lucide-react";
import { StudyMode } from "@/types/study";
import { cn } from "@/lib/utils";

const OPTIONS: { mode: StudyMode; label: string; icon: React.ReactNode }[] = [
  { mode: "flashcards", label: "Flashcards", icon: <Layers size={14} /> },
  { mode: "quiz", label: "Quiz", icon: <ListChecks size={14} /> },
];

export function ModeTabs({
  value,
  onChange,
  disabled,
}: {
  value: StudyMode;
  onChange: (mode: StudyMode) => void;
  disabled?: boolean;
}) {
  return (
    <div role="tablist" aria-label="Study mode" className="inline-flex gap-1 rounded-full border border-card-border bg-card p-1">
      {OPTIONS.map((opt) => (
        <button
          key={opt.mode}
          role="tab"
          aria-selected={value === opt.mode}
          disabled={disabled}
          onClick={() => onChange(opt.mode)}
          className={cn(
            "focus-ring flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60",
            value === opt.mode ? "bg-ink text-board dark:bg-chalk-yellow dark:text-[#14181a]" : "text-ink-muted hover:text-ink",
          )}
        >
          {opt.icon}
          {opt.label}
        </button>
      ))}
    </div>
  );
}
