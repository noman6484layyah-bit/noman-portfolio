"use client";

import { memo, useMemo, useState } from "react";
import Image from "next/image";
import { m } from "framer-motion";
import { MotionSection } from "@/components/providers/MotionSection";
import { projects, type Project } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";

function ProjectLink({
  href,
  label,
  projectTitle,
  variant,
}: {
  href: string;
  label: string;
  projectTitle: string;
  variant: "demo" | "github";
}) {
  const isPlaceholder = href === "#";
  const className =
    variant === "demo"
      ? "inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-medium text-accent-foreground transition-opacity hover:opacity-90"
      : "inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-xs font-medium text-muted transition-colors hover:border-foreground/20 hover:text-foreground";

  if (isPlaceholder) {
    return (
      <span
        className={cn(className, "cursor-not-allowed opacity-60")}
        aria-disabled="true"
        title={`${label} coming soon`}
      >
        {label}
      </span>
    );
  }

  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} for ${projectTitle}`}
    >
      {label}
    </a>
  );
}

const ProjectCard = memo(function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <ScrollReveal delay={index * 0.06}>
      <m.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="group relative overflow-hidden rounded-2xl border border-border bg-surface/40 transition-colors hover:border-foreground/15 hover:bg-surface/70"
      >
        <div className="relative p-4">
          {project.image ? (
            <>
              {!loaded && <Skeleton className="absolute inset-4 aspect-[16/10] rounded-xl" />}
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                <Image
                  src={project.image}
                  alt={project.imageAlt ?? `${project.title} project preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
                  loading={index < 2 ? "eager" : "lazy"}
                  priority={index < 2}
                  onLoad={() => setLoaded(true)}
                  className={cn(
                    "object-cover transition-transform duration-500 will-change-transform group-hover:scale-[1.02]",
                    loaded ? "opacity-100" : "opacity-0"
                  )}
                />
              </div>
            </>
          ) : (
            <div className="flex aspect-[16/10] items-center justify-center rounded-xl border border-border-subtle bg-surface/70 text-3xl font-semibold text-muted-strong">
              {project.title}
            </div>
          )}
        </div>

        <div className="space-y-4 p-6 pt-2">
          <div>
            <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
          </div>

          <ul className="flex flex-wrap gap-2" aria-label={`Technologies used in ${project.title}`}>
            {project.tech.map((tech) => (
              <li key={tech}>
                <span className="rounded-md border border-border bg-surface/70 px-2.5 py-1 text-xs font-medium text-muted">
                  {tech}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex gap-3 pt-2">
            <ProjectLink
              href={project.demoUrl}
              label="Live Demo"
              projectTitle={project.title}
              variant="demo"
            />
            <ProjectLink
              href={project.githubUrl}
              label="GitHub"
              projectTitle={project.title}
              variant="github"
            />
          </div>
        </div>
      </m.article>
    </ScrollReveal>
  );
});

export function Projects() {
  const [activeTech, setActiveTech] = useState("All");

  const techFilters = useMemo(() => {
    const all = new Set<string>();
    projects.forEach((project) => project.tech.forEach((tech) => all.add(tech)));
    return ["All", ...Array.from(all)];
  }, []);

  const visibleProjects =
    activeTech === "All"
      ? projects
      : projects.filter((project) => project.tech.includes(activeTech));

  return (
    <MotionSection>
      <section
        id="projects"
        className="relative border-t border-border-subtle bg-background py-24 sm:py-32"
        aria-labelledby="projects-heading"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Projects"
            headingId="projects-heading"
            title="Featured work"
            description="Projects that show my skills in C++, web development, databases and machine learning."
          />

          {projects.length === 0 ? (
            <ScrollReveal>
              <div className="max-w-2xl rounded-2xl border border-dashed border-border bg-surface/40 p-8 sm:p-10">
                <h3 className="text-lg font-semibold text-foreground">Projects coming soon</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  I&apos;m currently building a C++ project and a machine learning project. They
                  will appear here as soon as they are ready. Have an idea you want built?
                </p>
                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
                >
                  Start a project with me
                </a>
              </div>
            </ScrollReveal>
          ) : (
            <>
              <div
                className="mb-10 flex flex-wrap gap-2"
                role="group"
                aria-label="Filter projects by technology"
              >
                {techFilters.map((tech) => {
                  const selected = activeTech === tech;
                  return (
                    <button
                      key={tech}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveTech(tech)}
                      className={cn(
                        "relative rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300",
                        selected ? "text-accent-foreground" : "text-muted hover:text-foreground"
                      )}
                    >
                      {selected && (
                        <m.span
                          layoutId="activeProjectFilter"
                          className="absolute inset-0 rounded-full bg-accent"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10">{tech}</span>
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {visibleProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </MotionSection>
  );
}
