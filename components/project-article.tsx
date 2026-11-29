"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { DemoAction } from "@/components/demo-action";
import { useLanguage } from "@/components/language-provider";
import { ProjectCard } from "@/components/project-card";
import { ProjectImage } from "@/components/project-image";
import { StatusLabel } from "@/components/status-label";
import type { BilingualCard, ProjectView } from "@/lib/project-view";

export function ProjectArticle({
  project,
  related,
}: {
  project: ProjectView;
  related: BilingualCard[];
}) {
  const { lang, ui } = useLanguage();
  const tech = project.tech.length > 0 ? project.tech.join(", ") : ui.pending;
  const showClient = Boolean(project.client) && !project.hideClient;
  const features = project.features[lang];
  const body = project.body[lang];
  const live = project.status === "live" && Boolean(project.demoUrl);

  return (
    <article>
      <div className="mx-auto max-w-[1120px] px-6 pt-8">
        <Link href="/#du-an" className="inline-flex items-center gap-1 text-[14px] text-link hover:underline">
          <ChevronLeft className="size-4" aria-hidden="true" />
          {ui.backToProjects}
        </Link>
      </div>

      <header className="mx-auto max-w-[760px] px-6 pt-10 pb-12 text-center md:pt-16">
        <StatusLabel status={project.status} />
        <h1 className="mt-4 text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-[56px]">
          {project.title}
        </h1>
        <p className="mt-5 text-[19px] leading-[1.47] text-ink-secondary md:text-[21px]">{project.summary[lang]}</p>
        {project.tags[lang] ? (
          <p className="mt-4 text-[14px] text-muted-foreground">{project.tags[lang]}</p>
        ) : null}
        <div className="mt-8 flex justify-center">
          <DemoAction project={project} prominent />
        </div>
      </header>

      <div className="mx-auto max-w-[1120px] px-6">
        {project.gallery.length > 0 ? (
          <ul className="grid gap-4 md:grid-cols-2">
            {project.gallery.map((image, index) => (
              <li key={image.src} className={index === 0 ? "md:col-span-2" : undefined}>
                <figure className="howl-card overflow-hidden">
                  <div className="bg-[#f5f5f7]">
                    <ProjectImage
                      src={image.src}
                      alt={image.alt[lang]}
                      sizes={index === 0 ? "(min-width: 1120px) 1072px, 100vw" : "(min-width: 1120px) 520px, 100vw"}
                      preload={index === 0}
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-center text-[12px] leading-[1.33] text-muted-foreground">
                    {image.caption[lang]}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 text-center text-[17px] text-ink-secondary">{ui.screensPending}</p>
        )}
      </div>

      <div className="mx-auto max-w-[720px] px-6 py-16 md:py-24">
        <h2 className="text-[28px] font-semibold tracking-[-0.02em] text-foreground md:text-[32px]">{ui.intro}</h2>
        <div className="case-study mt-6">
          <Paragraphs text={body} empty={ui.pending} />
        </div>

        <h2 className="mt-16 text-[28px] font-semibold tracking-[-0.02em] text-foreground md:text-[32px]">
          {ui.features}
        </h2>
        {features.length > 0 ? (
          <ol className="mt-6 divide-y divide-border border-y border-border">
            {features.map((feature, index) => (
              <li key={feature} className="flex gap-6 py-5">
                <span className="w-8 text-[14px] text-muted-foreground tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[21px] tracking-[-0.015em] text-foreground">{feature}</span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-6 text-[17px] text-ink-secondary">{ui.pending}</p>
        )}

        <h2 className="mt-16 text-[28px] font-semibold tracking-[-0.02em] text-foreground md:text-[32px]">
          {ui.details}
        </h2>
        <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-border py-8 md:grid-cols-3">
          <div>
            <dt className="text-[12px] text-muted-foreground">{ui.year}</dt>
            <dd className="mt-1 text-[17px] text-foreground">{project.year ?? ui.pending}</dd>
          </div>
          <div>
            <dt className="text-[12px] text-muted-foreground">{ui.status}</dt>
            <dd className="mt-1 text-[17px] text-foreground">
              {project.status === "live" ? ui.statLive : ui.statEarlier}
            </dd>
          </div>
          <div>
            <dt className="text-[12px] text-muted-foreground">{ui.tech}</dt>
            <dd className="mt-1 text-[17px] text-foreground">{tech}</dd>
          </div>
          {showClient ? (
            <div>
              <dt className="text-[12px] text-muted-foreground">{ui.client}</dt>
              <dd className="mt-1 text-[17px] text-foreground">{project.client}</dd>
            </div>
          ) : null}
        </dl>
      </div>

      <section className="py-16 md:py-24">
        <div className="howl-card mx-auto max-w-[720px] px-6 py-12 text-center md:px-10">
          <h2 className="text-[32px] font-semibold tracking-[-0.02em] text-foreground md:text-[40px]">
            {live ? ui.ctaLiveTitle : ui.ctaClosedTitle}
          </h2>
          <p className="mt-4 text-[17px] leading-[1.47] text-ink-secondary">
            {live ? ui.ctaLiveBody : ui.ctaClosedBody}
          </p>
          <div className="mt-8 flex justify-center">
            <DemoAction project={project} prominent />
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section aria-labelledby="related-heading" className="py-16 md:py-24">
          <div className="mx-auto max-w-[1120px] px-6">
            <h2 id="related-heading" className="text-[32px] font-semibold tracking-[-0.02em] text-foreground">
              {ui.related}
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <ProjectCard project={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </article>
  );
}

function Paragraphs({ text, empty }: { text: string; empty: string }) {
  const parts = text
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length === 0) return <p>{empty}</p>;
  return parts.map((part) => <p key={part}>{part}</p>);
}
