import { FigureImage, Text, LocalDate } from "../language";
import type { StaticImageData } from "next/image";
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
      <FigureImage src={image} alt={alt} loading={eager ? "eager" : "lazy"} />
      <figcaption>{typeof caption === "string" ? <Text>{caption}</Text> : caption}</figcaption>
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
  children?: ReactNode;
}) {
  return (
    <article className="project-detail">
      <header className="project-detail-header">
        <h1><Text>{project.title}</Text></h1>
        {project.date && project.dateLabel && (
          <p className="project-detail-meta">
            <LocalDate date={project.date} label={project.dateLabel} />
            {project.endDate && <> – <LocalDate date={project.endDate.date} label={project.endDate.label} /></>}
          </p>
        )}
        <div className="prose project-intro">{intro}</div>
        {resource && (
          <a className="project-resource" href={resource.href} target="_blank" rel="noopener noreferrer">
            <Text>{resource.label}</Text>
          </a>
        )}
      </header>
      <ProjectFigure {...cover} eager />
      {children && <div className="project-body">{children}</div>}
      <ProjectNavigation slug={project.slug} />
    </article>
  );
}
