"use client";

import { m } from "framer-motion";
import { MotionSection } from "@/components/providers/MotionSection";
import { services } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, staggerItem } from "@/components/ui/ScrollReveal";

const icons: Record<string, React.ReactNode> = {
  layout: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="2" y="11" width="16" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  layers: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 2L2 7L10 12L18 7L10 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M2 12L10 17L18 12" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M2 9.5L10 14.5L18 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  monitor: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2" y="3" width="16" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 17H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M10 14V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  api: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M6 7L3 10L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 7L17 10L14 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11 4L9 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  database: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <ellipse cx="10" cy="5" rx="7" ry="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 5V10C3 11.657 6.134 13 10 13C13.866 13 17 11.657 17 10V5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 10V15C3 16.657 6.134 18 10 18C13.866 18 17 16.657 17 15V10" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  palette: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="7" cy="8" r="1.5" fill="currentColor" />
      <circle cx="12" cy="7" r="1.5" fill="currentColor" />
      <circle cx="13" cy="12" r="1.5" fill="currentColor" />
    </svg>
  ),
};

export function Services() {
  return (
    <MotionSection>
      <section
      id="services"
      className="relative border-t border-border-subtle bg-background py-24 sm:py-32"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          headingId="services-heading"
          title="What I can help you build"
          description="From concept to deployment — delivering polished, production-ready solutions."
          align="center"
          className="mx-auto"
        />

        <m.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <m.li
              key={service.title}
              variants={staggerItem}
              whileHover={{ y: -4 }}
              className="group rounded-2xl border border-border bg-surface/40 p-6 transition-colors hover:border-foreground/15 hover:bg-surface/70 sm:p-8"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface/70 text-muted transition-colors group-hover:text-foreground">
                {icons[service.icon]}
              </div>
              <h3 className="text-base font-semibold text-foreground">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
            </m.li>
          ))}
        </m.ul>
      </div>
    </section>
    </MotionSection>
  );
}
