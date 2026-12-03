import { Text, LocalImage } from "./language";
import Link from "next/link";
import { projects } from "./project-data";

export function ProjectList({
  headingLevel = 2,
  items = projects,
}: {
  headingLevel?: 2 | 3;
  items?: readonly (typeof projects)[number][];
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <ul className="project-list">
      {items.map((project) => (
        <li key={project.slug}>
          <Link className="project-link" href={`/projects/${project.slug}/`}>
            <div className="project-thumbnail" data-contain={"containThumbnail" in project ? project.containThumbnail : undefined}>
              <LocalImage
                src={project.image.src}
                srcSet={`${project.image.src} ${project.image.width}w, ${project.image2x.src} ${project.image2x.width}w`}
                sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 920px) calc(50vw - 48px), 420px"
                width={project.image.width}
                height={project.image.height}
                alt={project.imageAlt}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="project-summary">
              <Heading><Text>{project.title}</Text></Heading>
              <p><Text>{project.caption}</Text></p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
