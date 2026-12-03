import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { ProjectNavigation } from "../project-navigation";

type Figure = {
  image: StaticImageData;
  alt: string;
  caption: ReactNode;
};

export function ProjectFigure({ image, alt, caption, eager = false }: Figure & { eager?: boolean }) {
  return (
    <figure className="project-figure">
      <Image src={image} alt={alt} loading={eager ? "eager" : "lazy"} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function ProjectArticle({
  project,
  intro,
  cover,
  resource,
  children,
}: {
  project: {
    slug: string;
    title: string;
    date?: string;
    dateLabel?: string;
    endDate?: { date: string; label: string };
  };
  intro: ReactNode;
  cover: Figure;
  resource?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <article className="project-detail">
      <header className="project-detail-header">
        <h1>{project.title}</h1>
        {project.date && project.dateLabel && (
          <p className="project-detail-meta">
            <time dateTime={project.date}>{project.dateLabel}</time>
            {project.endDate && <> – <time dateTime={project.endDate.date}>{project.endDate.label}</time></>}
          </p>
        )}
        <div className="prose project-intro">{intro}</div>
        {resource && (
          <a className="project-resource" href={resource.href} target="_blank" rel="noopener noreferrer">
            {resource.label}
          </a>
        )}
      </header>
      <ProjectFigure {...cover} eager />
      <div className="project-body">{children}</div>
      <ProjectNavigation slug={project.slug} />
    </article>
  );
}
