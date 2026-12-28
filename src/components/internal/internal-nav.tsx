"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { SiteLink as Link } from "@/components/site-link";
import { Photo } from "@/components/site/photo";
import type { PhotoSource } from "@/lib/photos";

/* Core Team Applications sat here until Wave 2 closed. Its pages still open
   from direct links, and show a ClosedBanner. */
const NAV = [
  { href: "/internal", label: "Dashboard" },
  { href: "/internal/ebcb-directory", label: "EBCB Directory" },
  { href: "/internal/workshops", label: "Workshops" },
];

/**
 * The portal's header: the same bar and full-screen menu as the public site,
 * with the portal's own links and a way back out. SiteHeader renders this on
 * every /internal route.
 */
export function InternalNav({ logo }: { logo: PhotoSource }) {
  const path = (usePathname() ?? "/internal").replace(/\/$/, "");
  const menu = useRef<HTMLDialogElement>(null);

  const links = NAV.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={(href === "/internal" ? path === href : path.startsWith(href)) ? "page" : undefined}
      onClick={() => menu.current?.close()}
    >
      {label}
    </Link>
  ));
  const out = <Link href="/">Public Site</Link>;

  return (
    <>
      <header className="site-header wrap">
        <Link href="/internal" aria-label="A-yi's Corner — dashboard">
          <Photo photo={logo} alt="" sizes="62px" priority />
        </Link>
        <nav aria-label="Internal portal">{links}</nav>
        <div className="corner">{out}</div>
        <button
          type="button"
          className="menu-button text-button"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
        >
          Menu
        </button>
      </header>
      <dialog ref={menu} className="site-menu field" aria-label="Internal portal menu">
        <button type="button" className="text-button" onClick={() => menu.current?.close()}>
          Close
        </button>
        <nav aria-label="Internal portal">
          {links}
          {out}
        </nav>
      </dialog>
    </>
  );
}
