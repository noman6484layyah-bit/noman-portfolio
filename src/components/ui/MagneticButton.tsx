"use client";

import { memo, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  type?: "button" | "submit";
  disabled?: boolean;
}

const variants = {
  primary:
    "bg-accent text-accent-foreground hover:opacity-90 border border-transparent shadow-sm",
  secondary:
    "bg-transparent text-foreground/80 border border-border hover:border-foreground/20 hover:text-foreground hover:bg-surface/60",
  ghost: "bg-transparent text-muted hover:text-foreground",
};

function MagneticButtonComponent({
  children,
  className,
  href,
  onClick,
  variant = "primary",
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  const baseClasses = cn(
    "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-[transform,opacity,colors] duration-300 hover:scale-[1.02] active:scale-[0.98]",
    variants[variant],
    disabled && "pointer-events-none opacity-50",
    className
  );

  if (href) {
    return (
      <a href={href} className={baseClasses} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClasses}>
      {children}
    </button>
  );
}

export const MagneticButton = memo(MagneticButtonComponent);
