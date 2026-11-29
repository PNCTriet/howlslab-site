"use client";

import Link from "next/link";
import { AppWindow } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { ProjectImage } from "@/components/project-image";
import { StatusLabel } from "@/components/status-label";
import { cardSummary, type BilingualCard } from "@/lib/project-view";
import { fill } from "@/lib/ui-copy";

export function ProjectCard({ project }: { project: BilingualCard }) {
  const { lang, ui } = useLanguage();

  return (
    <article className="h-full">
      <Link
        href={`/projects/${project.slug}`}
        className="howl-card group flex h-full flex-col overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007aff]"
      >
        <div className="bg-[#f5f5f7]">
          <ProjectImage
            src={project.cover}
            alt={fill(ui.screenAlt, { title: project.title })}
            sizes="(min-width: 1280px) 360px, (min-width: 768px) 50vw, 100vw"
          />
        </div>
        <div className="flex flex-1 flex-col p-4">
          <div className="flex items-center justify-between gap-3">
            <AppWindow className="size-4 text-[#007aff] dark:text-[#0a84ff]" strokeWidth={1.75} aria-hidden="true" />
            <StatusLabel status={project.status} />
          </div>
          <h3 className="mt-3 text-[17px] font-semibold tracking-[-0.03em] text-foreground">
            {project.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-[13px] leading-[1.4] text-ink-secondary">
            {cardSummary(project, lang)}
          </p>
          <p className="mt-auto pt-3 text-[13px] font-medium text-[#007aff] dark:text-[#0a84ff]">{ui.learnMore}</p>
        </div>
      </Link>
    </article>
  );
}
