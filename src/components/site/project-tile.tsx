"use client";

import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { Photo } from "@/components/site/photo";
import type { PhotoSource } from "@/lib/photos";

export interface TileProject {
  slug: string;
  title: string;
  date: string;
  description: string;
  alt: string;
  /** Cover first, then any extra photos from the Sheet. */
  photos: PhotoSource[];
}

/** Run a DOM change as a view transition where the browser has them. */
function transition(change: () => void): Promise<unknown> {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !document.startViewTransition) {
    change();
    return Promise.resolve();
  }
  return document.startViewTransition(change).finished;
}

const MORPH = "project-photo";

/**
 * A project's photo, title and opening lines; selecting it grows the photo
 * into a dialog with the full text. The native <dialog> keeps the keyboard
 * inside while it's open and returns it to the tile afterwards.
 */
export function ProjectTile({
  project,
  sizes,
  className = "",
  style,
}: {
  project: TileProject;
  sizes: string;
  className?: string;
  style?: CSSProperties;
}) {
  const [open, setOpen] = useState(false);
  const cover = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const setMorph = (where: "cover" | "dialog" | null) => {
    if (cover.current) cover.current.style.viewTransitionName = where === "cover" ? MORPH : "";
    const large = dialog.current?.querySelector<HTMLElement>(".dialog-photo");
    if (large) large.style.viewTransitionName = where === "dialog" ? MORPH : "";
  };

  const show = async () => {
    setMorph("cover");
    await transition(() => {
      flushSync(() => setOpen(true));
      dialog.current?.showModal();
      setMorph("dialog");
    });
    setMorph(null);
  };

  const hide = async () => {
    if (!dialog.current?.open) return;
    setMorph("dialog");
    await transition(() => {
      dialog.current?.close();
      setMorph("cover");
    });
    setMorph(null);
    setOpen(false);
  };

  const [main, ...more] = project.photos;

  return (
    <article className={`tile card ${className}`} style={style} data-in>
      <div className="tile-photo" ref={cover}>
        {main ? (
          <Photo photo={main} alt={project.alt} sizes={sizes} />
        ) : (
          <div className="tile-plate" />
        )}
      </div>
      <div className="tile-text">
        <h3>
          <button type="button" aria-haspopup="dialog" onClick={show}>
            {project.title}
          </button>
        </h3>
        {project.date && <p className="tile-date">{project.date}</p>}
        {project.description && <p className="tile-body">{project.description}</p>}
        <span className="tile-more" aria-hidden>
          Read more
        </span>
      </div>

      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby={`project-${project.slug}`}
        onCancel={(e) => {
          e.preventDefault();
          hide();
        }}
        onClick={(e) => e.target === e.currentTarget && hide()}
      >
        {open && (
          <div className="dialog-grid">
            <div className="dialog-photos">
              {main && (
                <div className="dialog-photo">
                  <Photo
                    photo={main}
                    alt={project.alt}
                    sizes="(min-width: 760px) 560px, 94vw"
                    priority
                  />
                </div>
              )}
              {more.map((p) => (
                <Photo
                  key={p.src}
                  photo={p}
                  alt={project.alt}
                  sizes="(min-width: 760px) 560px, 94vw"
                />
              ))}
            </div>
            <div className="dialog-text">
              <button type="button" className="text-button" onClick={hide}>
                Close
              </button>
              <h2 id={`project-${project.slug}`}>{project.title}</h2>
              {project.date && <p className="tile-date">{project.date}</p>}
              {project.description && <p className="dialog-body">{project.description}</p>}
            </div>
          </div>
        )}
      </dialog>
    </article>
  );
}
