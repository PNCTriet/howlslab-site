import { projectEn } from "@/lib/project-en";
import type { Project, ProjectCardData, ProjectStatus } from "@/lib/types";

export const shotSize = { width: 1600, height: 1000 } as const;

export type Localized = { en: string; vi: string };

export type ProjectView = {
  title: string;
  slug: string;
  status: ProjectStatus;
  demoUrl?: string;
  cover: string;
  year?: number;
  tech: string[];
  client?: string;
  hideClient: boolean;
  summary: Localized;
  tags: Localized;
  features: { en: string[]; vi: string[] };
  body: Localized;
  gallery: { src: string; alt: Localized; caption: Localized }[];
};

export function toProjectView(project: Project): ProjectView {
  const en = projectEn[project.slug];
  return {
    title: project.title,
    slug: project.slug,
    status: project.status,
    demoUrl: project.demoUrl,
    cover: project.cover,
    year: project.year,
    tech: project.tech,
    client: project.client,
    hideClient: project.hideClient,
    summary: { en: en?.summary ?? project.summary, vi: project.summary },
    tags: {
      en: (en?.tags ?? project.tags).join(" · "),
      vi: project.tags.join(" · "),
    },
    features: { en: en?.features ?? project.features, vi: project.features },
    body: { en: en?.body ?? project.body, vi: project.body },
    gallery: project.gallery.map((image, index) => {
      const shot = en?.gallery[index];
      return {
        src: image.src,
        alt: { en: shot?.alt ?? image.alt, vi: shot?.altVi ?? image.alt },
        caption: { en: shot?.caption ?? image.caption, vi: shot?.captionVi ?? image.caption },
      };
    }),
  };
}

export type BilingualCard = ProjectCardData & { summaryEn: string };

export function cardSummary(card: BilingualCard, lang: "en" | "vi") {
  return lang === "en" ? card.summaryEn : card.summary;
}
