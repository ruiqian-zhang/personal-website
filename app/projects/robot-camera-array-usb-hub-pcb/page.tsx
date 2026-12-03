import { Text, LinkedText } from "../../language";
import type { Metadata } from "next";
import { projectBySlug, projectImages } from "../../project-data";
import { ProjectArticle, ProjectFigure } from "../project-article";

const project = projectBySlug["robot-camera-array-usb-hub-pcb"];

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

export default function RobotCameraArrayUsbHubPcb() {
  return (
    <ProjectArticle
      project={project}
      intro={
        <p><LinkedText id="hubIntro">I designed a USB hub to simplify camera wiring and improve power distribution on an autonomous robot for <a href="https://robogrinder.org/"><Text>{"RoboGrinder at Virginia Tech"}</Text></a>.</LinkedText></p>
      }
      cover={{
        image: projectImages.cameraHubTop,
        alt: "EasyEDA view of the hub’s red top copper layer, showing component footprints and traces",
        caption: "Top copper layer in EasyEDA (red)",
      }}
    >
      <section className="project-section" aria-labelledby="board-layout">
        <h2 id="board-layout"><Text>{"Board layout"}</Text></h2>
        <p><Text>{"I laid out the two-layer board in EasyEDA with four USB 2.0 ports and onboard power regulation. The hub combined the cameras’ separate cable connections into a single interface to the robot."}</Text></p>
        <ProjectFigure
          image={projectImages.cameraHubBottom}
          alt="EasyEDA view of the hub’s blue bottom copper layer, with VBUS traces visible"
          caption="Bottom copper layer in EasyEDA (blue)"
        />
      </section>
    </ProjectArticle>
  );
}
