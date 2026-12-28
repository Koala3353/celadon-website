import { formatExecutionDate } from "@/lib/format";
import { photo } from "@/lib/photos";
import type { TileProject } from "@/components/site/project-tile";
import type { Project } from "@/lib/types";

/** The part of a project its tile needs, with photos already looked up. */
export function toTile(project: Project): TileProject {
  return {
    slug: project.slug,
    title: project.title,
    date: project.executionDates.map(formatExecutionDate).join(" · "),
    description: project.description,
    alt: project.coverImageAlt || project.title,
    photos: [project.coverImageUrl, ...project.photos]
      .filter((url): url is string => Boolean(url))
      .map(photo),
  };
}
