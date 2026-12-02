"use client";

import { m } from "framer-motion";
import { useState } from "react";
import { MotionSection } from "@/components/providers/MotionSection";
import { skillCategories } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Skills() {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].name);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const currentCategory = skillCategories.find((category) => category.name === activeCategory)!;

  return (
    <MotionSection>
      <section
        id="skills"
      className="relative border-t border-border-subtle bg-background py-24 sm:py-32"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills"
          headingId="skills-heading"
          title="Technologies I work with"
          description="A curated toolkit built through academic projects, self-study, and hands-on development."
        />

        <div
          className="mb-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Skill categories"
        >
          {skillCategories.map((category) => {
            const selected = activeCategory === category.name;
            return (
              <button
                key={category.name}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`skills-panel-${category.name.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setActiveCategory(category.name)}
                className={cn(
                  "relative rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300",
                  selected ? "text-accent-foreground" : "text-muted hover:text-foreground"
                )}
              >
                {selected && (
                  <m.span
                    layoutId="activeSkillTab"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{category.name}</span>
              </button>
            );
          })}
        </div>

        <m.div
          key={activeCategory}
          id={`skills-panel-${activeCategory.toLowerCase().replace(/\s+/g, "-")}`}
          role="tabpanel"
          aria-label={`${activeCategory} skills`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4"
        >
          {currentCategory.skills.map((skill, index) => (
            <m.div
              key={skill}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.04, duration: 0.35 }}
              onMouseEnter={() => setHoveredSkill(skill)}
              onMouseLeave={() => setHoveredSkill(null)}
              className={cn(
                "group relative overflow-hidden rounded-xl border border-border bg-surface/40 p-5 transition-colors duration-300 will-change-transform",
                hoveredSkill === skill && "border-foreground/15 bg-surface/70"
              )}
            >
              <div className="relative flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-foreground">{skill}</span>
                <m.span
                  animate={{ rotate: hoveredSkill === skill ? 45 : 0, opacity: hoveredSkill === skill ? 1 : 0.5 }}
                  transition={{ duration: 0.25 }}
                  className="text-muted"
                  aria-hidden="true"
                >
                  ↗
                </m.span>
              </div>
              <m.div
                className="absolute bottom-0 left-0 h-px bg-foreground/70"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: hoveredSkill === skill ? 1 : 0 }}
                transition={{ duration: 0.25 }}
                style={{ originX: 0, width: "100%" }}
              />
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
    </MotionSection>
  );
}
