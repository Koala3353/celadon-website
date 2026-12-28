"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Marks anything with `data-in` once it scrolls into view; site.css does the
 * animating. The hidden starting state only applies after this has run (it
 * adds `motion` to <html>), so the page is complete without JavaScript, and
 * whatever is already on screen is never hidden first.
 */
export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-in]:not(.is-in)"));
    for (const el of targets) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add("is-in");
    }
    document.documentElement.classList.add("motion");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Also reveal what a jump link or fast scroll has already passed.
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of targets) if (!el.classList.contains("is-in")) observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
