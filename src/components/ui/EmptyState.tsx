import { NotebookPen } from "lucide-react";

export function EmptyState({ mode }: { mode: "flashcards" | "quiz" }) {
  return (
    <div className="animate-fade-up flex flex-col items-center justify-center rounded-2xl border border-dashed border-card-border px-6 py-16 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-card text-chalk-teal">
        <NotebookPen size={20} />
      </div>
      <p className="font-display text-base font-semibold text-ink">
        Nothing generated yet
      </p>
      <p className="mt-1.5 max-w-sm text-sm text-ink-muted">
        Paste your notes above, pick {mode === "flashcards" ? "Flashcards" : "Quiz"}, and hit Generate —
        your {mode === "flashcards" ? "deck" : "quiz"} will show up here.
      </p>
    </div>
  );
}
