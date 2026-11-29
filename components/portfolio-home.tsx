"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AppleButton } from "@/components/apple-button";
import { FeaturedProjects } from "@/components/featured-projects";
import { useLanguage } from "@/components/language-provider";
import { ProjectGrid } from "@/components/project-grid";
import { TextLink } from "@/components/text-link";
import type { BilingualCard } from "@/lib/project-view";

export function PortfolioHome({ projects }: { projects: BilingualCard[] }) {
  const { ui } = useLanguage();
  const liveCount = projects.filter((project) => project.status === "live").length;
  const earlierCount = projects.length - liveCount;

  useEffect(() => {
    document.title = ui.homeTitle;
  }, [ui.homeTitle]);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="rise mx-auto max-w-[1120px] px-6 pt-16 pb-14 text-center md:pt-24 md:pb-20 lg:pt-28">
          <p className="text-[14px] font-medium text-ink-secondary md:text-[17px]">{ui.eyebrow}</p>
          <h1 className="mx-auto mt-4 max-w-[14em] text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.032em] text-foreground sm:text-[56px] lg:text-[64px]">
            {ui.heroTitle}
          </h1>
          <p className="mx-auto mt-6 max-w-[40rem] text-pretty text-[19px] leading-[1.47] text-ink-secondary md:text-[21px]">
            {ui.heroBody}
          </p>
          <ul className="mx-auto mt-8 grid max-w-[520px] grid-cols-3 gap-3 text-left">
            <li className="howl-card px-4 py-3">
              <p className="text-[12px] text-muted-foreground">{ui.statLive}</p>
              <p className="mt-1 text-[22px] font-semibold tracking-[-0.03em] text-foreground tabular-nums">
                {liveCount}
              </p>
            </li>
            <li className="howl-card px-4 py-3">
              <p className="text-[12px] text-muted-foreground">{ui.statEarlier}</p>
              <p className="mt-1 text-[22px] font-semibold tracking-[-0.03em] text-foreground tabular-nums">
                {earlierCount}
              </p>
            </li>
            <li className="howl-card px-4 py-3">
              <p className="text-[12px] text-muted-foreground">{ui.statProjects}</p>
              <p className="mt-1 text-[22px] font-semibold tracking-[-0.03em] text-foreground tabular-nums">
                {projects.length}
              </p>
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <AppleButton nativeButton={false} render={<Link href="#du-an" />}>
              {ui.seeProjects}
            </AppleButton>
            <TextLink href="/contact">{ui.contact}</TextLink>
          </div>
        </div>
      </section>

      <div id="du-an">
        <FeaturedProjects projects={projects} />
        <ProjectGrid projects={projects} />
      </div>

      <section id="ve-howl" aria-labelledby="about-heading" className="border-t border-border py-16 md:py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1120px] items-start gap-10 px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <h2
              id="about-heading"
              className="max-w-[16ch] text-balance text-[32px] font-semibold tracking-[-0.02em] text-foreground md:text-[40px]"
            >
              {ui.aboutTitle}
            </h2>
            <p className="mt-6 max-w-[40rem] text-[17px] leading-[1.47] text-ink-secondary md:text-[19px]">
              {ui.aboutBody}
            </p>
          </div>
          <div className="howl-card p-8 md:p-10">
            <p className="text-[12px] font-medium text-muted-foreground">{ui.contactKicker}</p>
            <p className="mt-3 text-[21px] font-semibold tracking-[-0.02em] text-foreground">
              {ui.contactCardTitle}
            </p>
            <p className="mt-3 text-[17px] leading-[1.47] text-ink-secondary">{ui.contactCardBody}</p>
            <div className="mt-6">
              <AppleButton nativeButton={false} render={<Link href="/contact" />}>
                {ui.requestDemo}
              </AppleButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
