"use client";

import { AnimatePresence, m } from "framer-motion";
import { useState, type FormEvent } from "react";
import { MotionSection } from "@/components/providers/MotionSection";
import {
  budgetOptions,
  contactNeeds,
  personalInfo,
  socialLinks,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

interface FormData {
  name: string;
  email: string;
  need: string;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim()) {
    errors.name = "Name is required";
  } else if (data.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }

  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email";
  }

  if (!data.message.trim()) {
    errors.message = "Message is required";
  } else if (data.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters";
  }

  return errors;
}

// Free access key from https://web3forms.com (put it in .env.local, see the notes I sent).
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const whatsappLink = (text?: string) =>
  `https://wa.me/${personalInfo.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

const visibleSocials = socialLinks.filter(
  (link) => link.href !== "#" && link.label !== "WhatsApp"
);

const emptyForm: FormData = {
  name: "",
  email: "",
  need: contactNeeds[0],
  budget: budgetOptions[0],
  message: "",
};

export function Contact() {
  const [formData, setFormData] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const isSubmitting = status === "sending";
  const isSuccess = status === "success";

  const summary = () =>
    [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `What I need: ${formData.need}`,
      `Budget: ${formData.budget}`,
      "",
      formData.message,
    ].join("\n");

  const handleBlur = (field: keyof FormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldErrors = validateForm(formData);
    setErrors((prev) => ({ ...prev, [field]: fieldErrors[field as keyof FormErrors] }));
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const fieldErrors = validateForm({ ...formData, [field]: value });
      setErrors((prev) => ({ ...prev, [field]: fieldErrors[field as keyof FormErrors] }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({ name: true, email: true, message: true });

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setStatus("sending");

    try {
      if (!WEB3FORMS_KEY) throw new Error("Email service is not configured");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio inquiry: ${formData.need}`,
          from_name: "Portfolio contact form",
          name: formData.name,
          email: formData.email,
          need: formData.need,
          budget: formData.budget,
          message: formData.message,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("Send failed");

      setStatus("success");
      setFormData(emptyForm);
      setTouched({});
      setErrors({});
      setTimeout(() => setStatus("idle"), 8000);
    } catch {
      // Keep what the visitor typed and offer other ways to reach me.
      setStatus("error");
    }
  };

  return (
    <MotionSection>
      <section
        id="contact"
      className="relative border-t border-border-subtle bg-background py-24 sm:py-32"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          headingId="contact-heading"
          title="Let's work together"
          description="Tell me what you need, your budget and the details. I'll reply with how I can help."
        />

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <ScrollReveal className="lg:col-span-2">
            <address className="space-y-8 not-italic">
              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-strong">
                  Email
                </p>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-lg font-medium text-foreground transition-opacity hover:opacity-80"
                >
                  {personalInfo.email}
                </a>
              </div>
              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-strong">
                  Phone
                </p>
                <a
                  href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}
                  className="text-lg font-medium text-foreground transition-opacity hover:opacity-80"
                >
                  {personalInfo.phone}
                </a>
              </div>
              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-strong">
                  Location
                </p>
                <p className="text-lg font-medium text-foreground">{personalInfo.location}</p>
              </div>
            </address>

            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton href={whatsappLink()} variant="primary">
                Chat on WhatsApp
              </MagneticButton>
              <MagneticButton href={`mailto:${personalInfo.email}`} variant="secondary">
                Email me
              </MagneticButton>
            </div>

            {visibleSocials.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social profiles">
                {visibleSocials.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex rounded-full border border-border bg-surface/60 px-4 py-1.5 text-sm text-muted transition-colors hover:border-foreground/20 hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 rounded-2xl border border-border bg-surface/40 p-6">
              <p className="text-sm leading-relaxed text-muted">
                Typically responds within 24 hours. Open to freelance projects, internships, and
                full-time opportunities.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5"
              aria-busy={isSubmitting}
            >
              {(["name", "email"] as const).map((field) => (
                <div key={field}>
                  <label htmlFor={field} className="mb-2 block text-sm font-medium text-foreground/90">
                    {field === "name" ? "Name" : "Email"}
                  </label>
                  <input
                    id={field}
                    name={field}
                    type={field === "email" ? "email" : "text"}
                    autoComplete={field === "email" ? "email" : "name"}
                    value={formData[field]}
                    onChange={(event) => handleChange(field, event.target.value)}
                    onBlur={() => handleBlur(field)}
                    className={cn(
                      "w-full rounded-xl border bg-surface/60 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-strong focus:ring-2 focus:ring-foreground/10",
                      errors[field] && touched[field]
                        ? "border-red-500 focus:border-red-500"
                        : "border-border focus:border-foreground/25"
                    )}
                    placeholder={field === "name" ? "Your name" : "you@example.com"}
                    aria-invalid={!!(errors[field] && touched[field])}
                    aria-describedby={errors[field] && touched[field] ? `${field}-error` : undefined}
                  />
                  <AnimatePresence>
                    {errors[field] && touched[field] && (
                      <m.p
                        id={`${field}-error`}
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="mt-1.5 text-xs text-red-500"
                        role="alert"
                      >
                        {errors[field]}
                      </m.p>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="need" className="mb-2 block text-sm font-medium text-foreground/90">
                    What do you need?
                  </label>
                  <select
                    id="need"
                    name="need"
                    value={formData.need}
                    onChange={(event) => setFormData((prev) => ({ ...prev, need: event.target.value }))}
                    className="w-full rounded-xl border border-border bg-surface/60 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-foreground/25 focus:ring-2 focus:ring-foreground/10"
                  >
                    {contactNeeds.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" className="mb-2 block text-sm font-medium text-foreground/90">
                    Budget
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={(event) => setFormData((prev) => ({ ...prev, budget: event.target.value }))}
                    className="w-full rounded-xl border border-border bg-surface/60 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-foreground/25 focus:ring-2 focus:ring-foreground/10"
                  >
                    {budgetOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground/90">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  autoComplete="off"
                  value={formData.message}
                  onChange={(event) => handleChange("message", event.target.value)}
                  onBlur={() => handleBlur("message")}
                  className={cn(
                    "w-full resize-y rounded-xl border bg-surface/60 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-strong focus:ring-2 focus:ring-foreground/10",
                    errors.message && touched.message
                      ? "border-red-500 focus:border-red-500"
                      : "border-border focus:border-foreground/25"
                  )}
                  placeholder="Tell me about your project: what it should do, who it is for, and any deadline."
                  aria-invalid={!!(errors.message && touched.message)}
                  aria-describedby={errors.message && touched.message ? "message-error" : undefined}
                />
                <AnimatePresence>
                  {errors.message && touched.message && (
                    <m.p
                      id="message-error"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="mt-1.5 text-xs text-red-500"
                      role="alert"
                    >
                      {errors.message}
                    </m.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <MagneticButton type="submit" variant="primary" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Project Request"}
                </MagneticButton>

                <div aria-live="polite" aria-atomic="true" className="min-h-6">
                  <AnimatePresence>
                    {isSuccess && (
                      <m.p
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path
                            d="M3 8.5L6.5 12L13 4"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Message sent! I will get back to you soon.
                      </m.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {status === "error" && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/40 bg-red-500/5 p-4 text-sm text-foreground/90"
                >
                  <p>
                    Your message could not be sent from here. Nothing is lost: send it with one of
                    these instead.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-4 font-medium">
                    <a
                      className="underline underline-offset-4"
                      href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(
                        `Portfolio inquiry: ${formData.need}`
                      )}&body=${encodeURIComponent(summary())}`}
                    >
                      Open in my email app
                    </a>
                    <a
                      className="underline underline-offset-4"
                      href={whatsappLink(summary())}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Send on WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
    </MotionSection>
  );
}
