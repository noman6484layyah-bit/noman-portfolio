"use client";

import { useState } from "react";
import Image from "next/image";
import { personalInfo } from "@/data/portfolio";

const initials = personalInfo.name
  .split(" ")
  .map((part) => part[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

export function ProfilePhoto() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative shrink-0 self-center lg:self-auto">
      <div
        className="absolute -inset-4 rounded-full bg-[var(--glow)] blur-2xl"
        aria-hidden="true"
      />
      <div className="relative h-52 w-52 overflow-hidden rounded-full border border-border bg-surface sm:h-64 sm:w-64 lg:h-80 lg:w-80">
        {failed ? (
          <div className="flex h-full w-full items-center justify-center text-6xl font-semibold text-muted">
            {initials}
          </div>
        ) : (
          <Image
            src={personalInfo.profileImage}
            alt={`Portrait of ${personalInfo.name}`}
            fill
            priority
            sizes="(max-width: 1024px) 256px, 320px"
            className="object-cover"
            style={{ objectPosition: "50% 25%" }}
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}
