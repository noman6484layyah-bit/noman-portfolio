"use client";

import { useEffect, useRef, useState } from "react";

export function useInViewOnce<T extends Element>(margin = "-80px") {
  const ref = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: margin, threshold: 0 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [margin]);

  return { ref, isInView };
}
