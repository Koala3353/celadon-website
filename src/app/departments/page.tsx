import type { Metadata } from "next";
import { Fragment, type CSSProperties } from "react";
import { Photo } from "@/components/site/photo";
import { RiseWords } from "@/components/site/words";
import { ayiFor } from "@/lib/ayi";
import { copy, getDepartments } from "@/lib/content";
import { photo } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Departments",
  description:
    "Meet the six departments that run Ateneo Celadon — COMMPUB, CUL, EXREL, FIN, HR, and OSR — and the Ayi mascot that represents each one.",
  alternates: { canonical: "/departments/" },
};

export default function DepartmentsPage() {
  const departments = getDepartments();

  return (
    <div className="site">
      <section className="page-head dept-head field wrap">
        <p className="label">The organization</p>
        <h1 data-in>
          <RiseWords text={copy("departments_heading")} />
        </h1>
        <p className="intro">{copy("departments_body")}</p>
        <nav className="lineup" aria-label="Departments">
          {departments.map((d, i) => {
            const ayi = ayiFor(d.slug);
            return (
              <a key={d.slug} href={`#${d.slug}`} style={{ "--i": i } as CSSProperties}>
                <span>{d.name}</span>
                {ayi && (
                  <Photo photo={photo(ayi)} alt="" sizes="(min-width: 760px) 15vw, 30vw" priority />
                )}
              </a>
            );
          })}
        </nav>
      </section>

      <div className="depts wrap section" style={{ "--n": departments.length } as CSSProperties}>
        {departments.map((d, i) => {
          const ayi = ayiFor(d.slug);
          return (
            <Fragment key={d.slug}>
              {/* Jump target: the card itself is sticky, so linking to it
                  would do nothing once it's pinned. */}
              <span className="dept-anchor" id={d.slug} />
              <section
                className={`dept card ${i % 2 ? "field" : "tint"}`}
                aria-label={d.name}
                style={{ "--i": i } as CSSProperties}
              >
                <div className="dept-text">
                  <h2>{d.name}</h2>
                  <p>{d.overview}</p>
                  {ayi && (
                    <Photo
                      className="dept-ayi"
                      photo={photo(ayi)}
                      alt={`Ayi in ${d.name} colours`}
                      sizes="220px"
                      data-in=""
                    />
                  )}
                </div>
                <div className={`gallery gallery-${d.photos.length}`}>
                  {d.photos.map((src, i) => (
                    <Photo
                      key={src}
                      photo={photo(src)}
                      alt={`${d.name} department — photo ${i + 1} of ${d.photos.length}`}
                      sizes={
                        i === 0
                          ? "(min-width: 760px) 700px, 84vw"
                          : "(min-width: 760px) 340px, 42vw"
                      }
                    />
                  ))}
                </div>
              </section>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
