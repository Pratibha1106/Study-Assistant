"use client";

import { Bell, Search, Flame, Zap } from "lucide-react";

export function TopNav() {
  return (
    <header role="banner" className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-[var(--color-card-border)] bg-[var(--color-background)]/80 px-6 backdrop-blur-xl">
      <div className="flex flex-1 items-center gap-4">
        <div className="relative w-full max-w-md hidden sm:block">
          <Search aria-hidden="true" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            aria-label="Search your study sets"
            placeholder="Search your study sets..."
            className="focus-ring h-10 w-full rounded-full border border-[var(--color-card-border)] bg-white/5 pl-10 pr-4 text-sm text-white placeholder-gray-400 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div aria-label="Study Stats" className="hidden items-center gap-3 rounded-full border border-[var(--color-card-border)] bg-white/5 px-3 py-1.5 sm:flex">
          <div className="flex items-center gap-1.5 text-amber-500" aria-label="12 day streak">
            <Flame aria-hidden="true" className="h-4 w-4 fill-current" />
            <span className="text-sm font-bold">12</span>
          </div>
          <div className="h-4 w-[1px] bg-[var(--color-card-border)]" aria-hidden="true" />
          <div className="flex items-center gap-1.5 text-purple-400" aria-label="2.4k total XP">
            <Zap aria-hidden="true" className="h-4 w-4 fill-current" />
            <span className="text-sm font-bold">2.4k</span>
          </div>
        </div>

        <button aria-label="Notifications, 1 unread" className="focus-ring relative rounded-full p-2 text-gray-400 hover:bg-white/10 hover:text-white transition-colors">
          <Bell aria-hidden="true" className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 border-2 border-[var(--color-background)]" aria-hidden="true"></span>
        </button>

        <button aria-label="User Profile" className="focus-ring h-8 w-8 cursor-pointer rounded-full bg-gradient-to-tr from-blue-500 to-emerald-400 p-[2px] hover:scale-105 transition-transform">
          <img
            src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=transparent"
            alt=""
            className="h-full w-full rounded-full bg-[var(--color-background)]"
          />
        </button>
      </div>
    </header>
  );
}
