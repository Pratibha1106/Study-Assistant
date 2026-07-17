import { GraduationCap } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-board dark:bg-chalk-yellow dark:text-[#14181a]">
          <GraduationCap size={16} />
        </span>
        <span className="font-display text-[15px] font-semibold text-ink">
          Study <span className="chalk-underline">Assistant</span>
        </span>
      </div>
      <ThemeToggle />
    </header>
  );
}
