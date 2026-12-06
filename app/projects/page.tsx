import { Text } from "../language";
import type { Metadata } from "next";
import { ProjectList } from "../project-list";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <article className="projects-page">
      <h1><Text>{"Projects"}</Text></h1>
      <ProjectList showThumbnails={false} />
    </article>
  );
}

