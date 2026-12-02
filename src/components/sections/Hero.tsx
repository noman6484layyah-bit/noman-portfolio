"use client";

import { memo, useEffect, useRef } from "react";
import { personalInfo } from "@/data/portfolio";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";
import { cn } from "@/lib/utils";

const PARTICLES = Array.from({ length: 8 }, (_, index) => ({
  id: index,
  left: `${(index * 19 + 11) % 100}%`,
  top: `${(index * 23 + 17) % 100}%`,
  delay: `${index * 0.7}s`,
  duration: `${9 + (index % 4) * 2}s`,
}));

export const Hero = memo(function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px) and (pointer: fine)");

  useEffect(() => {
    if (!isDesktop || reducedMotion || !sectionRef.current) return;

    const section = sectionRef.current;
    let frame = 0;

    const handleMouseMove = (event: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        section.style.setProperty("--parallax-x", `${x * 16}px`);
        section.style.setProperty("--parallax-y", `${y * 16}px`);
        section.style.setProperty("--parallax-x-reverse", `${x * -12}px`);
        section.style.setProperty("--parallax-y-reverse", `${y * -12}px`);
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isDesktop, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100dvh] items-center overflow-hidden bg-background"
      aria-labelledby="hero-heading"
      style={
        {
          "--parallax-x": "0px",
          "--parallax-y": "0px",
          "--parallax-x-reverse": "0px",
          "--parallax-y-reverse": "0px",
        } as React.CSSProperties
      }
    >
      <div className="pointer-events-none absolute inset-0 grid-background" aria-hidden="true" />

      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[min(500px,70vw)] w-[min(500px,70vw)] -translate-x-1/2 rounded-full bg-[var(--glow)] blur-[120px] will-change-transform"
        style={{ transform: "translate3d(calc(-50% + var(--parallax-x)), var(--parallax-y), 0)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-1/4 top-1/2 h-[min(300px,50vw)] w-[min(300px,50vw)] rounded-full bg-border-subtle blur-[100px] will-change-transform"
        style={{
          transform: "translate3d(var(--parallax-x-reverse), var(--parallax-y-reverse), 0)",
        }}
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {PARTICLES.map((particle) => (
          <span
            key={particle.id}
            className="particle absolute h-1 w-1 rounded-full bg-muted/40"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 pb-20 lg:px-8">
        <div className="flex flex-col-reverse items-start gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <div className="max-w-3xl">
          <div
            className={cn("mb-8", !reducedMotion && "hero-reveal hero-reveal-delay-1")}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-1.5 text-xs font-medium text-muted">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                {!reducedMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-40" />
                )}
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              {personalInfo.availability}
            </span>
          </div>

          <div className="mb-6">
            <p
              className={cn(
                "mb-3 text-sm font-medium uppercase tracking-[0.25em] text-muted-strong",
                !reducedMotion && "hero-reveal hero-reveal-delay-2"
              )}
            >
              {personalInfo.title}
            </p>
            <h1
              id="hero-heading"
              className="text-[clamp(2.75rem,8vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-foreground"
            >
              {personalInfo.name}
            </h1>
          </div>

          <p
            className={cn(
              "mb-4 max-w-2xl text-xl font-medium tracking-tight text-foreground/85 sm:text-2xl",
              !reducedMotion && "hero-reveal hero-reveal-delay-3"
            )}
          >
            {personalInfo.headline}
          </p>

          <p
            className={cn(
              "mb-10 max-w-xl text-base leading-relaxed text-muted sm:text-lg",
              !reducedMotion && "hero-reveal hero-reveal-delay-4"
            )}
          >
            {personalInfo.subheadline}
          </p>

          <div
            className={cn(
              "flex flex-wrap gap-4",
              !reducedMotion && "hero-reveal hero-reveal-delay-5"
            )}
          >
            <MagneticButton href="#contact" variant="primary">
              Start a Project
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </MagneticButton>
            <MagneticButton href="#skills" variant="secondary">
              See My Skills
            </MagneticButton>
          </div>
        </div>

          <div className={cn(!reducedMotion && "hero-reveal hero-reveal-delay-3")}>
            <ProfilePhoto />
          </div>
        </div>

        {!reducedMotion && (
          <div
            className="hero-reveal hero-reveal-delay-6 absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
            aria-hidden="true"
          >
            <div className="hero-scroll-indicator flex flex-col items-center gap-2">
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-strong">
                Scroll
              </span>
              <div className="h-8 w-px bg-gradient-to-b from-muted to-transparent" />
            </div>
          </div>
        )}
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent"
        aria-hidden="true"
      />
    </section>
  );
});
