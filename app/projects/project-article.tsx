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
  engineering,
  references,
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
  engineering: {
    id?: string;
    challenges: readonly string[];
    tools: string;
    skills: string;
  };
  references?: ReactNode;
  children?: ReactNode;
}) {
  const engineeringHeading = engineering.id ?? "engineering-challenges";
  return (
    <article className="project-detail">
      <header className="project-detail-header">
        <h1><Text>{project.title}</Text></h1>
        {project.dateLabel && (
          <p className="project-detail-meta">
            {project.date ? <LocalDate date={project.date} label={project.dateLabel} /> : <Text>{project.dateLabel}</Text>}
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
      {cover && <ProjectFigure {...cover} eager />}
      <div className="project-body">
        {children}
        <section className="project-section prose" aria-labelledby={engineeringHeading}>
          <h2 id={engineeringHeading}><Text>Engineering challenges</Text></h2>
          {engineering.challenges.map(challenge => <p key={challenge}><Text>{challenge}</Text></p>)}
          <dl className="project-engineering-details">
            <div>
              <dt><Text>Tools</Text></dt>
              <dd><Text>{engineering.tools}</Text></dd>
            </div>
            <div>
              <dt><Text>Skills</Text></dt>
              <dd><Text>{engineering.skills}</Text></dd>
            </div>
          </dl>
        </section>
        {references}
      </div>
      <ProjectNavigation slug={project.slug} />
    </article>
  );
}
