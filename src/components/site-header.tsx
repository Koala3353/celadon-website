"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { InternalNav } from "@/components/internal/internal-nav";
import { SiteLink as Link } from "@/components/site-link";
import { Photo } from "@/components/site/photo";
import type { PhotoSource } from "@/lib/photos";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/departments", label: "Departments" },
  { href: "/projects", label: "Projects" },
];

export function SiteHeader({ logo }: { logo: PhotoSource }) {
  const pathname = usePathname() ?? "/";
  const menu = useRef<HTMLDialogElement>(null);

  // The internal portal (/internal) is a different area with its own nav
  // (dashboard, deputy apps, a way back to the public site) — swap the
  // whole header rather than trying to make one nav serve both.
  if (pathname === "/internal" || pathname.startsWith("/internal/")) {
    return <InternalNav logo={logo} />;
  }

  const path = pathname.replace(/\/$/, "") || "/";
  const links = NAV.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={path === href ? "page" : undefined}
      onClick={() => menu.current?.close()}
    >
      {label}
    </Link>
  ));
  const corner = <Link href="/internal">A-yi&rsquo;s Corner</Link>;

  return (
    <>
      <header className="site-header wrap">
        <Link href="/" aria-label="Ateneo Celadon — home">
          <Photo photo={logo} alt="" sizes="62px" priority />
        </Link>
        <nav aria-label="Main">{links}</nav>
        <div className="corner">{corner}</div>
        <button
          type="button"
          className="menu-button text-button"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
        >
          Menu
        </button>
      </header>
      <dialog ref={menu} className="site-menu field" aria-label="Main menu">
        <button type="button" className="text-button" onClick={() => menu.current?.close()}>
          Close
        </button>
        <nav aria-label="Main">
          {links}
          {corner}
        </nav>
      </dialog>
    </>
  );
}
