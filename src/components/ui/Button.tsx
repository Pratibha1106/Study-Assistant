"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading}
        className={cn(
          "focus-ring inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-150",
          "disabled:cursor-not-allowed disabled:opacity-50",
          size === "md" ? "px-5 py-2.5 text-sm" : "px-3.5 py-1.5 text-xs",
          variant === "primary" &&
            "bg-ink text-board hover:opacity-90 active:scale-[0.98] dark:bg-chalk-yellow dark:text-[#14181a]",
          variant === "secondary" &&
            "border border-card-border bg-card text-ink hover:border-chalk-teal/60 active:scale-[0.98]",
          variant === "ghost" && "text-ink-muted hover:text-ink hover:bg-card",
          variant === "danger" && "border border-chalk-red/40 bg-chalk-red-soft text-chalk-red hover:opacity-90",
          className,
        )}
        {...props}
      >
        {loading && (
          <span className="sr-only" aria-live="polite">Loading...</span>
        )}
        {loading && <Loader2 aria-hidden="true" size={14} className="animate-spin" />}
        {children}
      </button>
    );
  },
);
Button.displayName = "Button";
