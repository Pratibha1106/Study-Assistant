"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Layers, CheckSquare, BarChart2, History, Settings, LogOut, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Flashcards", href: "/flashcards", icon: Layers },
  { name: "Quiz", href: "/quiz", icon: CheckSquare },
  { name: "Analytics", href: "/analytics", icon: BarChart2 },
  { name: "Study History", href: "/history", icon: History },
];

const bottomItems = [
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <nav aria-label="Sidebar Navigation" className="fixed inset-y-0 left-0 z-50 w-64 glass flex flex-col border-r border-[var(--color-card-border)] bg-[var(--color-background)]/80">
      <div className="flex h-16 items-center px-6 gap-3 border-b border-[var(--color-card-border)]">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/20" aria-hidden="true">
          <BookOpen className="h-4 w-4 text-white" />
        </div>
        <span className="font-display text-lg font-bold text-white tracking-wide">Study AI</span>
      </div>

      <div className="flex-1 space-y-1 px-3 py-6">
        <div id="menu-label" className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Menu</div>
        <ul aria-labelledby="menu-label" className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group focus-ring relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive 
                      ? "text-white bg-white/10 shadow-sm" 
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/20 to-transparent border border-blue-500/30"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <item.icon aria-hidden="true" className={cn("h-5 w-5 relative z-10", isActive ? "text-blue-400" : "text-gray-400 group-hover:text-blue-400 transition-colors")} />
                  <span className="relative z-10">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-t border-[var(--color-card-border)] p-3">
        <ul className="space-y-1">
          {bottomItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group focus-ring flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive ? "text-white bg-white/10" : "text-gray-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  <item.icon aria-hidden="true" className="h-5 w-5 text-gray-400 group-hover:text-white" />
                  {item.name}
                </Link>
              </li>
            );
          })}
          <li>
            <button aria-label="Log Out" className="focus-ring group mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-colors">
              <LogOut aria-hidden="true" className="h-5 w-5" />
              Log Out
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
