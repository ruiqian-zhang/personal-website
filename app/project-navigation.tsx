import { ArticleNavigation } from "./article-navigation";
import { projects } from "./project-data";

export function ProjectNavigation({ slug }: { slug: string }) {
  const index = projects.findIndex(project => project.slug === slug);
  const next = projects[(index + 1) % projects.length];
  return (
    <ArticleNavigation
      label="Project navigation"
      back={{ href: "/projects/", label: "All projects" }}
      next={{ href: `/projects/${next.slug}/`, label: "Next project", title: next.title }}
    />
  );
}
