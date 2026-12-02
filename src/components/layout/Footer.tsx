import { navLinks, personalInfo, socialLinks } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-xs font-semibold text-foreground">
                NA
              </span>
              <span className="font-medium text-foreground">{personalInfo.name}</span>
            </div>
            <p className="text-sm leading-relaxed text-muted">
              {personalInfo.title} crafting modern digital experiences from Islamabad, Pakistan.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-muted-strong">
              Navigation
            </h2>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-muted-strong">
              Connect
            </h2>
            <ul className="space-y-2">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  {link.href === "#" ? (
                    <span className="text-sm text-muted-strong" aria-disabled="true">
                      {link.label}
                    </span>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${link.label} profile`}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-strong">
            &copy; {year} {personalInfo.name}. All rights reserved.
          </p>
          <p className="text-sm text-muted-strong">Built with Next.js and Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
