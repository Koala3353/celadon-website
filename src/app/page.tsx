import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Button } from "@/components/site/button";
import { ProjectTile } from "@/components/site/project-tile";
import { Photo } from "@/components/site/photo";
import { Stats } from "@/components/site/stats";
import { WordmarkBand } from "@/components/site/wordmark-band";
import { RiseWords, Words } from "@/components/site/words";
import { copy, getPublishedProjects } from "@/lib/content";
import { photo } from "@/lib/photos";
import { toTile } from "@/lib/tiles";

// Hand-picked for the home page teaser rather than "whatever's newest" —
// swap slugs here to feature different projects.
const FEATURED_SLUGS = ["rose-sale", "binondo-amazing-race", "chinese-new-year"];

const HERO_PRINTS = [
  "/covers/chinese-new-year.jpg",
  "/departments/hr-general-assembly.jpg",
  "/about/celadon-team.jpg",
  "/covers/binondo-amazing-race.jpg",
  "/covers/mandopop-music-festival.jpg",
];

const CELAZINE_COVERS = [
  { src: "/celazine/vol-1-unabridged.jpg", alt: "CelaZine Vol. 1 — Unabridged" },
  { src: "/celazine/vol-2-countenance.jpg", alt: "CelaZine Vol. 2 — Countenance" },
  { src: "/celazine/womens-month-special.jpg", alt: "CelaZine Special — Women's Month" },
];

// No title override — the layout's default ("Ateneo Celadon") is already
// the right title for the root page. Setting one here would run it through
// the "%s — Ateneo Celadon" template and read as "Home — Ateneo Celadon".
export const metadata: Metadata = {
  description:
    "Ateneo Celadon (ADMU Celadon / ADMU CLDN) is the premier Chinese-Filipino student organization of the Ateneo de Manila University — six departments, dozens of cultural festivals and projects, and a community built on Chinese-Filipino heritage since 1985.",
  alternates: { canonical: "/" },
};

export default function Home() {
  const allProjects = getPublishedProjects();
  const featured = FEATURED_SLUGS.map((slug) => allProjects.find((p) => p.slug === slug)).filter(
    (p) => p != null,
  );

  return (
    <div className="site">
      <section className="hero field">
        <div className="hero-backdrop">
          <Photo
            photo={photo("/hero-collage.jpg")}
            alt=""
            sizes="(min-width: 760px) 960px, 240px"
            loading="eager"
          />
        </div>
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="label">Est. {copy("est_year")} · Loyola Heights</p>
            <h1>
              <RiseWords text={copy("hero_line_1")} />
            </h1>
            <p className="hero-tagline">{copy("org_tagline")}</p>
            <Button href="/about">About us</Button>
          </div>
          {/* Ayi in front of a handful of the org's own photos, dealt out like
              prints. They drift apart on scroll and lean with the pointer. */}
          <div className="hero-art" data-pointer>
            {HERO_PRINTS.map((src, i) => (
              <div className="print" key={src} style={{ "--i": i } as CSSProperties}>
                <Photo
                  photo={photo(src)}
                  alt=""
                  sizes="(min-width: 760px) 300px, 45vw"
                  loading="eager"
                />
              </div>
            ))}
            <Photo
              className="hero-ayi"
              photo={photo("/ayi/ayi.png")}
              alt="Ayi, Celadon's panda mascot"
              sizes="(min-width: 760px) 400px, 55vw"
              priority
            />
          </div>
        </div>
      </section>

      <WordmarkBand />

      <section className="wrap section">
        <div className="who">
          <div className="who-text card tint" data-in>
            <p className="label">About Us</p>
            <h2>{copy("about_heading")}</h2>
            <p className="statement">
              <Words text={copy("about_body_short")} />
            </p>
            <Button href="/about">More about Celadon</Button>
          </div>
          <div className="who-photo card drift" data-in style={{ "--i": 1 } as CSSProperties}>
            <Photo
              photo={photo("/about/celadon-banner.jpg")}
              alt="The Ateneo Celadon banner at an event"
              sizes="(min-width: 760px) 520px, 92vw"
            />
          </div>
        </div>
        <Stats />
      </section>

      <section className="wrap section flush">
        <div className="section-head">
          <h2 data-in>
            <RiseWords text={copy("projects_heading")} />
          </h2>
          <Button href="/projects">All projects</Button>
        </div>
        <div className="panels">
          {featured.map((project, i) => (
            <ProjectTile
              key={project.slug}
              project={toTile(project)}
              sizes="(min-width: 1000px) 800px, 92vw"
              style={{ "--i": i } as CSSProperties}
            />
          ))}
        </div>
      </section>

      <section className="wrap section flush">
        <div className="zine card field">
          <div className="zine-text">
            <h2 data-in>
              <RiseWords text={copy("celazine_heading")} />
            </h2>
            <p>{copy("celazine_body")}</p>
            <Button href={copy("celazine_url")} external>
              Read CelaZine
            </Button>
          </div>
          <div className="zine-covers">
            {CELAZINE_COVERS.map((cover) => (
              <Photo
                key={cover.src}
                photo={photo(cover.src)}
                alt={cover.alt}
                sizes="(min-width: 760px) 280px, 40vw"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
