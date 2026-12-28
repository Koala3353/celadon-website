"use client";

import { usePathname } from "next/navigation";

/**
 * Picks the public or the portal footer — split out as its own tiny client
 * component because SiteFooter calls `copy()`, which needs to stay
 * server-side.
 */
export function FooterSwitch({
  publicContent,
  internalContent,
}: {
  publicContent: React.ReactNode;
  internalContent: React.ReactNode;
}) {
  const pathname = usePathname() ?? "/";
  const isInternal = pathname === "/internal" || pathname.startsWith("/internal/");
  return <>{isInternal ? internalContent : publicContent}</>;
}
