"use client";

import { m } from "framer-motion";
import { MotionSection } from "@/components/providers/MotionSection";
import { personalInfo, stats } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ScrollReveal, staggerContainer, staggerItem } from "@/components/ui/ScrollReveal";

export function About() {
  return (
    <MotionSection>
      <section
      id="about"
      className="relative border-t border-border-subtle bg-background py-24 sm:py-32"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          headingId="about-heading"
          title="Engineering thoughtful solutions with precision"
          description="A developer who cares about the details — from architecture to interaction."
        />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal>
            <div className="space-y-6 text-base leading-relaxed text-muted">
              <p>
                I&apos;m <span className="text-foreground">{personalInfo.name}</span>, a{" "}
                {personalInfo.title.toLowerCase()} and {personalInfo.education.toLowerCase()} at{" "}
                <span className="text-foreground">{personalInfo.university}</span>.
              </p>
              <p>
                My passion lies at the intersection of software engineering and user experience.
                I build full-stack applications that are not only functional but thoughtfully
                designed — solving real problems with clean, maintainable code.
              </p>
              <p>
                I started with C++, OOP (in C++ and Java) and data structures, then moved to the
                web with React, Next.js, Node and Express, backed by SQL, PL/SQL and MongoDB. I
                also know the basics of networking, and I&apos;m going deep into machine learning
                with a project in progress.
              </p>
              <p className="border-l-2 border-foreground/30 pl-4 text-foreground/90">
                {personalInfo.startup}
              </p>
            </div>

            <ul className="mt-8 flex flex-wrap gap-3" aria-label="Core strengths">
              {["Problem Solving", "Full Stack", "Clean Code", "Continuous Learning"].map(
                (tag) => (
                  <li key={tag}>
                    <span className="rounded-full border border-border bg-surface/70 px-4 py-1.5 text-xs font-medium text-muted">
                      {tag}
                    </span>
                  </li>
                )
              )}
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={0.12}>
            <m.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid list-none grid-cols-2 gap-4"
              aria-label="Professional statistics"
            >
              {stats.map((stat) => (
                <m.li
                  key={stat.label}
                  variants={staggerItem}
                  className="rounded-2xl border border-border bg-surface/40 p-6 transition-colors hover:border-foreground/15 hover:bg-surface/70"
                >
                  <p className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-muted">{stat.label}</p>
                </m.li>
              ))}
            </m.ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
    </MotionSection>
  );
}
