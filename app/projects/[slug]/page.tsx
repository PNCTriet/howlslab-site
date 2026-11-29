import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectArticle } from "@/components/project-article";
import { projectEn } from "@/lib/project-en";
import { getAllProjects, getProject, toCard } from "@/lib/projects";
import { toProjectView } from "@/lib/project-view";
import type { Project } from "@/lib/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Not found" };
  const description = projectEn[project.slug]?.summary ?? project.summary;
  return {
    title: project.title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description,
      url: `/projects/${project.slug}`,
      images: [{ url: project.cover, width: 1600, height: 1000 }],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = relatedProjects(project, getAllProjects()).map(toCard);

  return <ProjectArticle project={toProjectView(project)} related={related} />;
}

function relatedProjects(current: Project, all: Project[]) {
  const rest = all.filter((item) => item.slug !== current.slug);
  const same = rest.filter((item) => item.status === current.status);
  const others = rest.filter((item) => item.status !== current.status);
  return [...same, ...others].slice(0, 3);
}
