"use client";

import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface/50 text-muted transition-colors hover:border-foreground/20 hover:text-foreground"
    >
      <span className="relative h-5 w-5" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className={cn(
            "absolute inset-0 h-5 w-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
            mounted && isDark
              ? "rotate-0 scale-100 opacity-100"
              : "rotate-90 scale-0 opacity-0"
          )}
        >
          <path
            d="M12 3a1 1 0 0 1 1 1v1.062A7.002 7.002 0 0 1 19.938 11H21a1 1 0 1 1 0 2h-1.062A7.002 7.002 0 0 1 13 19.938V21a1 1 0 1 1-2 0v-1.062A7.002 7.002 0 0 1 4.062 13H3a1 1 0 0 1 0-2h1.062A7.002 7.002 0 0 1 11 4.062V4a1 1 0 0 1 1-1Z"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="4" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className={cn(
            "absolute inset-0 h-5 w-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
            mounted && !isDark
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-90 scale-0 opacity-0"
          )}
        >
          <path
            d="M21 14.5A8.5 8.5 0 1 1 9.5 3 6.5 6.5 0 0 0 21 14.5Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  );
}
