import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Photo } from "@/components/site/photo";
import { Stats } from "@/components/site/stats";
import { RiseWords, Words } from "@/components/site/words";
import { copy, copyList } from "@/lib/content";
import { photo } from "@/lib/photos";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Established in 1985, Ateneo Celadon — also known as ADMU Celadon, ADMU CLDN, or Ateneo Cela — has spent 40 years developing Chinese-Filipino leaders at the Ateneo de Manila University.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  const identity = [
    { heading: copy("vision_heading"), body: copy("vision_body") },
    { heading: copy("mission_heading"), body: copy("mission_body") },
    { heading: copy("core_competency_heading"), body: copyList("core_competency_body").join(" ") },
  ];

  return (
    <div className="site">
      <section className="page-head about-head field wrap">
        <p className="label">About Us</p>
        <h1 data-in>
          <RiseWords text={copy("about_heading")} />
        </h1>
        <p className="intro">{copy("org_tagline")}</p>
      </section>
      <div className="about-photo card">
        <Photo
          photo={photo("/about/celadon-team.jpg")}
          alt="Ateneo Celadon members"
          sizes="(min-width: 1320px) 1240px, 92vw"
          priority
        />
      </div>

      <section className="lead wrap section">
        <div className="lead-head">
          <p className="label" data-in>
            The organization
          </p>
          <h2 data-in>
            <RiseWords text="Celadon at a glance" />
          </h2>
        </div>
        <div className="lead-body">
          {copy("about_body")
            .split(/\n\s*\n/)
            .map((paragraph, i) => (
              <p key={i} data-in={i === 0 ? undefined : ""}>
                {i === 0 ? <Words text={paragraph} /> : paragraph}
              </p>
            ))}
        </div>
      </section>

      <div className="wrap">
        <Stats />
      </div>

      <section className="wrap section">
        <p className="label" data-in>
          Identity
        </p>
        <h2 data-in>
          <RiseWords text="What We Stand For" />
        </h2>
        <div className="identity">
          {identity.map(({ heading, body }, i) => (
            <div
              className={`card ${i === 0 ? "field" : "tint"}`}
              key={heading}
              data-in
              style={{ "--i": i % 2 } as CSSProperties}
            >
              <h3>{heading}</h3>
              <p>{body}</p>
            </div>
          ))}
          <div className="advocacy card field" data-in style={{ "--i": 1 } as CSSProperties}>
            <h3>{copy("core_advocacy_heading")}</h3>
            <p>
              <Words text={copy("core_advocacy_body")} />
            </p>
            <Photo photo={photo("/ayi/ayi.png")} alt="" sizes="200px" />
          </div>
        </div>
      </section>

      <section className="wrap section flush">
        <h2 data-in>
          <RiseWords text={copy("purposes_heading")} />
        </h2>
        <ul className="purposes">
          {copyList("purposes_body").map((item, i) => (
            <li key={i} data-in>
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
