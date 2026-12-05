import { Text, LinkedText } from "../../language";
import type { Metadata } from "next";
import { projectBySlug, projectImages } from "../../project-data";
import { ProjectArticle, ProjectFigure } from "../project-article";

const project = projectBySlug["dev-board"];

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

export default function MicrocontrollerDevelopmentBoard() {
  return (
    <ProjectArticle
      project={project}
      intro={
        <p><LinkedText id="boardIntro">My first PCB was a training project with <a href="https://robogrinder.org/"><Text>{"RoboGrinder at Virginia Tech"}</Text></a>. I designed and built a custom 51-pin development board around the STC89C52RC microcontroller.</LinkedText></p>
      }
      cover={{
        image: projectImages.developmentBoardTop,
        alt: "Red top copper layer with the microcontroller footprint and labeled pin headers",
        caption: "Top copper layer in EasyEDA (red)",
      }}
      engineering={{
        challenges: ["On my first PCB, I routed the microcontroller’s power and signal connections to labeled headers across two copper layers, then assembled the board by hand."],
        tools: "EasyEDA, soldering iron",
        skills: "Microcontroller board design, two-layer PCB routing, and hand soldering",
      }}
    >
      <section className="project-section" aria-labelledby="layout-and-assembly">
        <h2 id="layout-and-assembly"><Text>{"Layout and assembly"}</Text></h2>
        <p><Text>{"I laid out the two-layer board in EasyEDA and soldered every component by hand."}</Text></p>
        <ProjectFigure
          image={projectImages.developmentBoardBottom}
          alt="Blue bottom copper layer showing power and signal traces between the pin headers"
          caption="Bottom copper layer in EasyEDA (blue)"
        />
      </section>
    </ProjectArticle>
  );
}
