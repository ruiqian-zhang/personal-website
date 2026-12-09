import type { Metadata } from "next";
import { Text } from "../../language";
import stargazeCover from "../../generated-images/Stargaze.webp";
import { projectBySlug } from "../../project-data";
import { ProjectArticle } from "../project-article";

const project = projectBySlug.stargazer;

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

export default function ProjectStargazer() {
  const dashboardUrl = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${project.slug}/`;

  return (
    <ProjectArticle
      project={project}
      intro={<p><Text>I built Project Stargazer to follow Artemis II without jumping between video streams, mission updates, and a separate timeline. The dashboard puts the broadcasts, mission clock, weather at Kennedy Space Center, and crew information in one view.</Text></p>}
      cover={{ image: stargazeCover, alt: project.imageAlt, caption: "Artemis II mission emblem used in Project Stargazer" }}
      resource={{ href: dashboardUrl, label: "Open Project Stargazer" }}
      engineering={{
        challenges: [
          "The mission timeline supports touch, mouse, and trackpad input. It carries momentum after a drag and snaps to the nearest milestone.",
          "The news and weather panels update independently, so a slow or unavailable feed does not block the rest of the dashboard.",
        ],
        tools: "React, Vite, SVG, YouTube embeds, and Open-Meteo",
        skills: "Responsive layouts, pointer interactions, and data fetching",
      }}
    >
      <section className="project-section prose" aria-labelledby="dashboard-layouts">
        <h2 id="dashboard-layouts"><Text>Dashboard layouts</Text></h2>
        <p><Text>Gallery and Triple make it easier to watch several streams side by side. Focused and Cinema give one stream most of the space while keeping the others within reach.</Text></p>
        <p><a href="https://github.com/ruiqian-zhang/mission-control"><Text>View source on GitHub</Text></a></p>
      </section>
    </ProjectArticle>
  );
}
