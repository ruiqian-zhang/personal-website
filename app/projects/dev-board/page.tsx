import { Text, LinkedText } from "../../language";
import type { Metadata } from "next";
import topView from "../../generated-images/STC89C52RC_Top_2D.webp";
import bottomView from "../../generated-images/STC89C52RC_Bottom_2D.webp";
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
        <p><LinkedText id="boardIntro">My first PCB was a training project with <a href="https://robogrinder.org/"><Text>{"RoboGrinder at Virginia Tech"}</Text></a>. I designed a development board around the STC89C52RC microcontroller in EasyEDA and soldered every component by hand.</LinkedText></p>
      }
      engineering={{
        challenges: ["The routing challenge was bringing the microcontroller’s signals out to labeled headers while fitting the USB, power, and reset circuitry on the same two-layer board."],
        tools: "EasyEDA, soldering iron",
        skills: "Microcontroller board design, two-layer PCB routing, and hand soldering",
      }}
    >
      <section className="project-section" aria-labelledby="board-views">
        <h2 id="board-views"><Text>Board views</Text></h2>
        <ProjectFigure image={topView} alt={project.imageAlt} caption="2D view of the PCB top side" eager />
        <ProjectFigure
          image={bottomView}
          alt="Bottom of the STC89C52RC board showing routed traces, resistor pads, and the MCU Board ONE silkscreen"
          caption="2D view of the PCB bottom side"
        />
      </section>
      <section className="project-section" aria-labelledby="layout-and-assembly">
        <h2 id="layout-and-assembly"><Text>PCB routing</Text></h2>
        <ProjectFigure
          image={projectImages.developmentBoardTop}
          alt="Red top copper layer with the microcontroller footprint and labeled pin headers"
          caption="Top copper layer in EasyEDA (red)"
        />
        <ProjectFigure
          image={projectImages.developmentBoardBottom}
          alt="Blue bottom copper layer showing power and signal traces between the pin headers"
          caption="Bottom copper layer in EasyEDA (blue)"
        />
      </section>
    </ProjectArticle>
  );
}
