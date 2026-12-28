import type { Metadata } from "next";
import { ProjectTile } from "@/components/site/project-tile";
import { Photo } from "@/components/site/photo";
import { Stats } from "@/components/site/stats";
import { WordmarkBand } from "@/components/site/wordmark-band";
import { RiseWords, Words } from "@/components/site/words";
import { SiteLink as Link } from "@/components/site-link";
import { copy, getPublishedProjects } from "@/lib/content";
import { photo } from "@/lib/photos";
import { toTile } from "@/lib/tiles";

// Hand-picked for the home page teaser rather than "whatever's newest" —
// swap slugs here to feature different projects.
const FEATURED_SLUGS = ["rose-sale", "binondo-amazing-race", "chinese-new-year"];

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
      {/* The photo starts beside the text and grows to fill the screen as you
          scroll; the headline slides apart above it. */}
      <section className="hero navy">
        <div className="hero-stage">
          <div className="hero-backdrop">
            <Photo
              photo={photo("/hero-collage.jpg")}
              alt=""
              sizes="(min-width: 760px) 480px, 130px"
              loading="eager"
            />
          </div>
          <h1 className="hero-title">
            {copy("hero_line_1")
              .split(" ")
              .map((word, i) => (
                <span key={i}>{i > 0 ? ` ${word}` : word}</span>
              ))}
          </h1>
          <div className="hero-text">
            <p className="label">Est. {copy("est_year")} · Loyola Heights</p>
            <p className="hero-tagline">{copy("org_tagline")}</p>
            <Link className="button" href="/about">
              About us
            </Link>
          </div>
          <div className="hero-photo">
            <Photo
              photo={photo("/departments/hr-general-assembly.jpg")}
              alt="General Assembly"
              sizes="max(100vw, 165vh)"
              priority
            />
          </div>
          <Photo
            className="hero-ayi"
            photo={photo("/ayi/ayi.png")}
            alt="Ayi, Celadon's panda mascot"
            sizes="(min-width: 760px) 22vw, 34vw"
            priority
          />
        </div>
      </section>

      <WordmarkBand />

      <section className="who">
        <div className="who-text">
          <div>
            <p className="label" data-in>
              About Us
            </p>
            <h2 data-in>
              <RiseWords text={copy("about_heading")} />
            </h2>
          </div>
          <p className="statement">
            <Words text={copy("about_body_short")} />
          </p>
          <Link className="button" href="/about">
            More about Celadon
          </Link>
        </div>
        <div className="who-photo drift">
          <Photo
            photo={photo("/about/celadon-banner.jpg")}
            alt="The Ateneo Celadon banner at an event"
            sizes="(min-width: 760px) 42vw, 100vw"
          />
        </div>
      </section>

      <Stats />

      <section className="wrap section">
        <div className="section-head">
          <h2 data-in>
            <RiseWords text={copy("projects_heading")} />
          </h2>
          <Link className="button" href="/projects">
            All projects
          </Link>
        </div>
        <div className="stack">
          {featured.map((project, i) => (
            <ProjectTile
              key={project.slug}
              project={toTile(project)}
              sizes="(min-width: 1000px) 60vw, 92vw"
              style={{ "--i": i } as React.CSSProperties}
            />
          ))}
        </div>
      </section>

      <section className="zine wrap section">
        <div className="zine-text">
          <h2 data-in>
            <RiseWords text={copy("celazine_heading")} />
          </h2>
          <p>{copy("celazine_body")}</p>
          <a
            className="button"
            href={copy("celazine_url")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read CelaZine
          </a>
        </div>
        <div className="zine-covers">
          {CELAZINE_COVERS.map((cover) => (
            <Photo
              key={cover.src}
              photo={photo(cover.src)}
              alt={cover.alt}
              sizes="(min-width: 760px) 26vw, 46vw"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
