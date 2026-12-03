"use client";

import { useLanguage } from "./language";

import Link from "next/link";
import { projects } from "./project-data";

export function ProjectNavigation({ slug }: { slug: string }) {
  const { t } = useLanguage();
  const index = projects.findIndex(project => project.slug === slug);
  const next = projects[(index + 1) % projects.length];
  return <nav className="project-navigation" aria-label={t("Project navigation")}>
    <Link className="project-back" href="/projects/"><span>{t("All projects")}</span></Link>
    <Link className="project-next" href={`/projects/${next.slug}/`} aria-label={`${t("Next project")}: ${t(next.title)}`}><span>{t(next.title)}</span></Link>
  </nav>;
}
