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
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      // Everything above the screen counts as seen, so a jump link or a fast
      // scroll never leaves a gap behind.
      { rootMargin: "100000px 0px -8% 0px" },
    );
    for (const el of targets) if (!el.classList.contains("is-in")) observer.observe(el);

    // Lets the opening photos lean a little towards the pointer.
    const art = document.querySelector<HTMLElement>("[data-pointer]");
    const lean = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      art?.style.setProperty("--px", (e.clientX / window.innerWidth - 0.5).toFixed(3));
      art?.style.setProperty("--py", (e.clientY / window.innerHeight - 0.5).toFixed(3));
    };
    if (art) window.addEventListener("pointermove", lean, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", lean);
    };
  }, [pathname]);

  return null;
}
