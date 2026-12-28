import NextLink from "next/link";
import type { ComponentProps } from "react";

const isPortalPath = (href: string) => href === "/internal" || href.startsWith("/internal/");

// The public site and the portal are separate deployments (GitHub Pages and
// the Cloudflare Worker), so moving between them has to be a real page load:
// the client router can't fetch one half's page data from the other.
const BUILT_FOR_PORTAL = process.env.NEXT_PUBLIC_SITE_TARGET === "portal";

/** `next/link`, except for links that leave the current half of the site. */
export function SiteLink({ href, prefetch, ...rest }: ComponentProps<typeof NextLink> & { href: string }) {
  if (href.startsWith("/") && isPortalPath(href) !== BUILT_FOR_PORTAL) {
    const [path, hash] = href.split("#");
    const to = `${path.endsWith("/") ? path : `${path}/`}${hash ? `#${hash}` : ""}`;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { replace, scroll, shallow, passHref, onNavigate, legacyBehavior, as, locale, transitionTypes, ...anchor } = rest as Record<string, unknown>;
    return <a href={to} {...(anchor as ComponentProps<"a">)} />;
  }
  return <NextLink href={href} prefetch={prefetch} {...rest} />;
}
