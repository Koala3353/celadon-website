import type { Metadata } from "next";
import type { CSSProperties } from "react";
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
      <section className="dept-head navy wrap">
        <div className="dept-intro">
          <div>
            <p className="label">The organization</p>
            <h1 data-in>
              <RiseWords text={copy("departments_heading")} />
            </h1>
          </div>
          <p className="intro">{copy("departments_body")}</p>
        </div>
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

      {departments.map((d) => {
        const ayi = ayiFor(d.slug);
        return (
          <section className="dept wrap" id={d.slug} key={d.slug}>
            <div className="dept-text">
              <h2 data-in>
                <RiseWords text={d.name} />
              </h2>
              <p>{d.overview}</p>
              {ayi && (
                <Photo
                  className="dept-ayi"
                  photo={photo(ayi)}
                  alt={`Ayi in ${d.name} colours`}
                  sizes="180px"
                  data-in=""
                />
              )}
            </div>
            <div className={`gallery gallery-${d.photos.length}`}>
              {d.photos.map((src, i) => (
                <div className="gallery-photo drift" key={src} data-in>
                  <Photo
                    photo={photo(src)}
                    alt={`${d.name} department — photo ${i + 1} of ${d.photos.length}`}
                    sizes={
                      i === 0 ? "(min-width: 760px) 62vw, 92vw" : "(min-width: 760px) 32vw, 46vw"
                    }
                  />
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
