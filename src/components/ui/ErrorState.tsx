import { AlertTriangle, RefreshCw, WifiOff, Clock, FileWarning } from "lucide-react";
import { GenerateError } from "@/types/study";
import { Button } from "@/components/ui/Button";

const COPY: Record<GenerateError["kind"], { title: string; hint: string; icon: React.ReactNode }> = {
  network: {
    title: "Couldn't reach the server",
    hint: "Check your connection and try again.",
    icon: <WifiOff size={18} />,
  },
  timeout: {
    title: "The model took too long",
    hint: "It might be under load — try again, or shorten your input.",
    icon: <Clock size={18} />,
  },
  bad_json: {
    title: "The model's response wasn't valid JSON",
    hint: "This happens sometimes with free-tier or local models. Try again.",
    icon: <FileWarning size={18} />,
  },
  bad_shape: {
    title: "The response didn't match the expected format",
    hint: "The model returned something, but not in the shape this app expects.",
    icon: <FileWarning size={18} />,
  },
  empty: {
    title: "Nothing to generate from",
    hint: "Paste some notes or describe a topic first.",
    icon: <AlertTriangle size={18} />,
  },
  server: {
    title: "The model provider returned an error",
    hint: "This is usually temporary — try again in a moment.",
    icon: <AlertTriangle size={18} />,
  },
  aborted: {
    title: "Request cancelled",
    hint: "A newer request took over.",
    icon: <RefreshCw size={18} />,
  },
};

export function ErrorState({
  error,
  onRetry,
}: {
  error: GenerateError;
  onRetry?: () => void;
}) {
  const copy = COPY[error.kind];
  return (
    <div className="animate-fade-up rounded-2xl border border-chalk-red/30 bg-chalk-red-soft/60 p-6">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 shrink-0 text-chalk-red">{copy.icon}</div>
        <div className="min-w-0 flex-1">
          <p className="font-display text-sm font-semibold text-ink">{copy.title}</p>
          <p className="mt-1 text-sm text-ink-muted">
            {error.kind === "server" && error.message ? error.message : copy.hint}
          </p>
          {error.raw && (
            <details className="mt-3">
              <summary className="cursor-pointer font-mono-ui text-xs text-ink-muted">
                Show raw response
              </summary>
              <pre className="mt-2 max-h-40 overflow-auto rounded-lg bg-board-2 p-3 font-mono-ui text-xs text-ink-muted">
                {error.raw}
              </pre>
            </details>
          )}
          {onRetry && (
            <Button variant="secondary" size="sm" className="mt-4" onClick={onRetry}>
              <RefreshCw size={13} /> Try again
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
