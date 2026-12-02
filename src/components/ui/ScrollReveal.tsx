"use client";

import { m, type Variants } from "framer-motion";
import { memo, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

const getDirectionOffset = (direction: ScrollRevealProps["direction"]) => {
  switch (direction) {
    case "up":
      return { y: 28 };
    case "down":
      return { y: -28 };
    case "left":
      return { x: 28 };
    case "right":
      return { x: -28 };
    default:
      return {};
  }
};

function ScrollRevealComponent({
  children,
  className,
  delay = 0,
  direction = "up",
}: ScrollRevealProps) {
  const offset = getDirectionOffset(direction);

  const variants: Variants = {
    hidden: { opacity: 0, ...offset },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={variants}
      className={cn("will-change-transform", className)}
    >
      {children}
    </m.div>
  );
}

export const ScrollReveal = memo(ScrollRevealComponent);

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.08 },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};
