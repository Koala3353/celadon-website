import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { MonthBar } from "@/components/site/month-bar";
import { ProjectTile } from "@/components/site/project-tile";
import { RiseWords } from "@/components/site/words";
import { copy, getPublishedProjects } from "@/lib/content";
import { formatExecutionDate } from "@/lib/format";
import { toTile } from "@/lib/tiles";
import type { Project } from "@/lib/types";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Ateneo Celadon's projects — cultural festivals, business summits, and community initiatives that bring Chinese-Filipino culture to life at the Ateneo de Manila University.",
  alternates: { canonical: "/projects/" },
};

/** Projects grouped by the month they first run, in calendar order. */
function byMonth(projects: Project[]) {
  const groups = new Map<string, Project[]>();
  for (const project of projects) {
    const key = [...project.executionDates].sort()[0] ?? String(project.year);
    groups.set(key, [...(groups.get(key) ?? []), project]);
  }
  return [...groups].map(([key, items]) => {
    const [month, year] = formatExecutionDate(key).split(" ");
    return { id: `m-${key}`, month, year, items };
  });
}

export default function ProjectsPage() {
  const projects = getPublishedProjects();
  const months = byMonth(projects);

  return (
    <div className="site">
      <section className="page-head field wrap">
        <p className="label">Our work</p>
        <h1 data-in>
          <RiseWords text={copy("projects_heading")} />
        </h1>
        <p className="intro">{copy("projects_body")}</p>
        <p className="count">
          {projects.length} project{projects.length === 1 ? "" : "s"}
        </p>
      </section>

      {projects.length === 0 ? (
        <p className="wrap section">No projects published yet.</p>
      ) : (
        <>
          <MonthBar months={months.map(({ id, month }) => ({ id, label: month }))} />
          {months.map(({ id, month, year, items }) => (
            <section className="month wrap" id={id} key={id}>
              <h2 data-in>
                <RiseWords text={month} />
                {year && <small>{year}</small>}
              </h2>
              <div className={`month-tiles month-${Math.min(items.length, 3)}`}>
                {items.map((project, i) => (
                  <ProjectTile
                    key={project.slug}
                    project={toTile(project)}
                    sizes="(min-width: 940px) 700px, 92vw"
                    style={{ "--i": i } as CSSProperties}
                  />
                ))}
              </div>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
