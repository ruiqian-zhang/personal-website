import { FigureImage, Text, LocalDate } from "../language";
import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { ProjectNavigation } from "../project-navigation";
import { ProjectOutline, type ProjectOutlineItem } from "./project-outline";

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
  source,
  engineering,
  references,
  outline,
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
  cover?: Figure;
  resource?: { href: string; label: string };
  source?: string;
  engineering: {
    id?: string;
    challenges?: readonly string[];
    lessons?: ReactNode;
    tools: string;
    skills: string;
  };
  references?: ReactNode;
  outline?: readonly ProjectOutlineItem[];
  children?: ReactNode;
}) {
  const engineeringHeading = engineering.id ?? "engineering-challenges";
  const article = (
    <article className="project-detail">
      <header className="project-detail-header" id={outline ? "project-overview" : undefined}>
        <h1><Text>{project.title}</Text></h1>
        {project.dateLabel && (
          <p className="project-detail-meta">
            {project.date ? <LocalDate date={project.date} label={project.dateLabel} shortMonth /> : <Text>{project.dateLabel}</Text>}
            {project.endDate && <> – <LocalDate {...project.endDate} shortMonth /></>}
          </p>
        )}
        <div className="prose project-intro">{intro}</div>
        <dl className="project-engineering-details">
          <dt><Text>Tools</Text></dt>
          <dd><Text>{engineering.tools}</Text></dd>
          <dt><Text>Skills</Text></dt>
          <dd><Text>{engineering.skills}</Text></dd>
        </dl>
        {(resource || source) && (
          <div className="project-resources">
            {resource && (
              <a className="project-resource" href={resource.href} target="_blank" rel="noopener noreferrer">
                <Text>{resource.label}</Text>
              </a>
            )}
            {source && (
              <a className="project-resource" href={source} target="_blank" rel="noopener noreferrer">
                <Text>View source on GitHub</Text>
              </a>
            )}
          </div>
        )}
      </header>
      {cover && <ProjectFigure {...cover} eager />}
      <div className="project-body">
        {children}
        {engineering.challenges && (
          <section className="project-section prose" aria-labelledby={engineeringHeading}>
            <h2 id={engineeringHeading}><Text>Engineering challenges</Text></h2>
            {engineering.challenges.map(challenge => <p key={challenge}><Text>{challenge}</Text></p>)}
            {engineering.lessons}
          </section>
        )}
        {references}
      </div>
      <ProjectNavigation slug={project.slug} />
    </article>
  );

  return outline ? (
    <div className="project-layout">
      <ProjectOutline items={[["project-overview", "Overview"], ...outline]} />
      {article}
    </div>
  ) : article;
}
