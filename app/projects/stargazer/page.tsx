import type { Metadata } from "next";
import { Text } from "../../language";
import cinemaLayout from "../../generated-images/Stargazer_Cinema.webp";
import galleryLayout from "../../generated-images/Stargazer_Gallery.webp";
import missionTimeline from "../../generated-images/Stargazer_Timeline.webp";
import { projectBySlug } from "../../project-data";
import { ProjectArticle, ProjectFigure } from "../project-article";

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
      cover={{ image: galleryLayout, alt: project.imageAlt, caption: "The Gallery layout shows every stream at the same size." }}
      resource={{ href: dashboardUrl, label: "Open Project Stargazer" }}
      source="https://github.com/ruiqian-zhang/mission-control"
      engineering={{
        challenges: [
          "The mission timeline supports touch, mouse, and trackpad input. It carries momentum after a drag and snaps to the nearest milestone.",
          "The news and weather panels update independently, so a slow or unavailable feed does not block the rest of the dashboard.",
        ],
        lessons: <ProjectFigure image={missionTimeline} alt="Mission timeline panel showing splashdown highlighted at T+9d 1h 32m on a curved path" caption="The mission timeline ends at splashdown." />,
        tools: "React, Vite, SVG, YouTube embeds, and Open-Meteo",
        skills: "Responsive layouts, pointer interactions, and data fetching",
      }}
    >
      <section className="project-section" aria-labelledby="dashboard-layouts">
        <h2 id="dashboard-layouts"><Text>Dashboard layouts</Text></h2>
        <div className="prose">
          <p><Text>Gallery and Triple make it easier to watch several streams side by side. Focused and Cinema give one stream most of the space while keeping the others within reach.</Text></p>
        </div>
        <ProjectFigure image={cinemaLayout} alt="Project Stargazer in the Cinema layout, with one large liftoff replay above three smaller streams" caption="The Cinema layout enlarges one stream and keeps the rest below it." />
      </section>
    </ProjectArticle>
  );
}
