import type { Metadata } from "next";
import { projectBySlug, projectImages } from "../../project-data";
import { ProjectArticle, ProjectFigure } from "../project-article";

const project = projectBySlug["microcontroller-development-board"];

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

export default function MicrocontrollerDevelopmentBoard() {
  return (
    <ProjectArticle
      project={project}
      intro={
        <p>My first PCB was a training project with <a href="https://robogrinder.org/">RoboGrinder at Virginia Tech</a>. I designed and built a custom 51-pin development board around the STC89C52RC microcontroller.</p>
      }
      cover={{
        image: projectImages.developmentBoardTop,
        alt: "Red top copper layer with the microcontroller footprint and labeled pin headers",
        caption: "Top copper layer in EasyEDA (red)",
      }}
    >
      <section className="project-section" aria-labelledby="layout-and-assembly">
        <h2 id="layout-and-assembly">Layout and assembly</h2>
        <p>I laid out the two-layer board in EasyEDA and soldered every component by hand.</p>
        <ProjectFigure
          image={projectImages.developmentBoardBottom}
          alt="Blue bottom copper layer showing power and signal traces between the pin headers"
          caption="Bottom copper layer in EasyEDA (blue)"
        />
      </section>
    </ProjectArticle>
  );
}
