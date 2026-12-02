"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navLinks, personalInfo } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

const sectionIds = navLinks.map((link) => link.href.replace("#", ""));

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 24);
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const activeHref = useMemo(
    () => `#${activeSection}`,
    [activeSection]
  );

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled || mobileOpen
            ? "glass-nav border-b border-border shadow-[0_1px_0_0_var(--border-subtle)_inset]"
            : "bg-transparent"
        )}
      >
        <nav
          className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6 lg:px-8"
          aria-label="Main navigation"
        >
          <a
            href="#hero"
            className="group flex items-center gap-2 text-sm font-medium text-foreground"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-xs font-semibold transition-colors group-hover:border-foreground/20">
              NA
            </span>
            <span className="hidden sm:inline">{personalInfo.name.split(" ")[0]}</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative rounded-lg px-3 py-2 text-sm transition-colors",
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-foreground"
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute inset-x-3 -bottom-0.5 h-px bg-foreground/80" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="#contact"
              className="hidden rounded-full border border-border bg-surface/60 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-foreground/20 md:inline-flex"
            >
              Get in touch
            </a>
            <button
              type="button"
              className="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface/50 lg:hidden"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              <div className="flex w-4 flex-col gap-1" aria-hidden="true">
                <span
                  className={cn(
                    "h-0.5 w-full bg-muted transition-transform duration-300",
                    mobileOpen && "translate-y-1.5 rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "h-0.5 w-full bg-muted transition-opacity duration-300",
                    mobileOpen && "opacity-0"
                  )}
                />
                <span
                  className={cn(
                    "h-0.5 w-full bg-muted transition-transform duration-300",
                    mobileOpen && "-translate-y-1.5 -rotate-45"
                  )}
                />
              </div>
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        inert={!mobileOpen}
        className={cn(
          "fixed inset-0 z-40 glass-nav transition-opacity duration-300 lg:hidden",
          mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <nav
          className="flex h-full flex-col items-center justify-center gap-2 pt-16"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "px-6 py-3 text-2xl font-medium transition-colors",
                  isActive ? "text-foreground" : "text-muted hover:text-foreground"
                )}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      </div>
    </>
  );
}
