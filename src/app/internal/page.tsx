import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { CommitteeExplorer } from "@/components/committee-explorer";
import { SkyHero } from "@/components/internal/sky-hero";
import { Reveal } from "@/components/motion/reveal";
import { getCoreTeamCommittees } from "@/lib/content";

// Members-only — access is enforced at the edge by the Cloudflare Worker in
// /worker (Google sign-in checked against the member roster in KV), not in
// this app. This page has no auth logic of its own; it's just marked
// noindex and left out of sitemap.ts so it isn't offered to crawlers or
// the public nav.
export const metadata: Metadata = {
  title: "A-yi's Corner",
  robots: { index: false, follow: false },
};

export default function InternalPortalHomePage() {
  const coreTeamCommittees = getCoreTeamCommittees();

  return (
    <>
      <SkyHero
        title="A-yi's Corner"
        heroImage={{ src: "/internal/ayis-corner-cover.webp", alt: "A-yi's Corner" }}
      />

      {/* Slides up over the artwork. */}
      <div className="sheet bg-white">
        {/* The Deputy and Core Team application cards sat here until both
            closed. Their pages still resolve from direct links, with a
            ClosedBanner. */}

        {/* ---- Core Team committees ----------------------------------- */}
        <section className="band-y">
          <Container>
            <Reveal className="max-w-3xl">
              <p className="sky-display eyebrow text-sky-navy/70" data-reveal>
                Core Team
              </p>
              <h2 className="sky-display mt-4 font-semibold text-sky-navy" data-reveal>
                The committees
              </h2>
              <p className="prose-body mt-5 text-lg text-muted-foreground" data-reveal>
                Every project’s Core Team is built from these committees. Open one to see what the work
                actually involves.
              </p>
            </Reveal>
            <CommitteeExplorer committees={coreTeamCommittees} />
          </Container>
        </section>
      </div>
    </>
  );
}
