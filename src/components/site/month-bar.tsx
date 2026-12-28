"use client";

import { useEffect, useRef, useState } from "react";

/** Sticky month index: jumps to a month and follows along as you scroll. */
export function MonthBar({ months }: { months: { id: string; label: string }[] }) {
  const [current, setCurrent] = useState(months[0]?.id);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    for (const { id } of months) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [months]);

  // Keep the current month in sight on a narrow bar, without moving the page.
  useEffect(() => {
    const nav = bar.current;
    const link = nav?.querySelector<HTMLElement>("[aria-current]");
    if (nav && link)
      nav.scrollTo({ left: link.offsetLeft - nav.clientWidth / 3, behavior: "smooth" });
  }, [current]);

  return (
    <nav className="months wrap" aria-label="Months" ref={bar}>
      {months.map(({ id, label }) => (
        <a key={id} href={`#${id}`} aria-current={id === current ? "true" : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}
