"use client";

import { m } from "framer-motion";
import { MotionSection } from "@/components/providers/MotionSection";
import { experience } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Experience() {
  return (
    <MotionSection>
      <section
      id="experience"
      className="relative border-t border-border-subtle bg-background py-24 sm:py-32"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          headingId="experience-heading"
          title="Learning journey"
          description="A timeline of academic growth, self-directed learning, and professional development."
        />

        <div className="relative">
          <div
            className="absolute left-[7px] top-2 hidden h-[calc(100%-16px)] w-px bg-border md:block"
            aria-hidden="true"
          />

          <ol className="list-none space-y-8" aria-label="Learning journey timeline">
            {experience.map((item, index) => (
              <li key={`${item.title}-${item.period}`}>
                <ScrollReveal delay={index * 0.08}>
                  <div className="relative flex gap-6 md:gap-10">
                    <div className="relative hidden shrink-0 md:block" aria-hidden="true">
                      <m.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15, type: "spring", stiffness: 320 }}
                        className="relative z-10 mt-1.5 h-[15px] w-[15px] rounded-full border-2 border-muted bg-background"
                      >
                        <div className="absolute inset-[3px] rounded-full bg-foreground/70" />
                      </m.div>
                    </div>

                    <m.div
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.25 }}
                      className="flex-1 rounded-2xl border border-border bg-surface/40 p-6 transition-colors hover:border-foreground/15 hover:bg-surface/70 sm:p-8"
                    >
                      <div className="mb-3 flex flex-wrap items-center gap-3">
                        <time className="rounded-full border border-border bg-surface/70 px-3 py-1 text-xs font-medium text-muted">
                          {item.period}
                        </time>
                        <span className="text-xs text-muted-strong md:hidden">{item.organization}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                      <p className="mt-1 hidden text-sm text-muted md:block">{item.organization}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                    </m.div>
                  </div>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
    </MotionSection>
  );
}
