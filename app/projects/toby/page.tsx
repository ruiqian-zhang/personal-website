import { LinkedText, Text } from "../../language";
import type { Metadata } from "next";
import { projectBySlug, projectImages } from "../../project-data";
import { ProjectArticle, ProjectFigure } from "../project-article";

const project = projectBySlug.toby;

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

export default function Toby() {
  return (
    <ProjectArticle
      project={project}
      intro={
        <p>
          <Text>{"At Cal Hacks 13.0, my team of four built a prototype with a wheel at the end of each articulated leg. The wheels let TOBY roll, while the legs can change its stance on uneven ground. I handled the electronics, including power distribution, motor drivers, and sensor integration."}</Text>{" "}
          <LinkedText id="tobyInspiration">TOBY is inspired by <a href="https://www.mondorobotics.com/pages/beni-camera-robot">Beni</a> from Mondo Robotics.</LinkedText>
        </p>
      }
      cover={{
        image: projectImages.tobyCad,
        alt: "TOBY CAD rendering showing its body, articulated legs, and two wheels",
        caption: "Fusion 360 model showing the articulated legs and wheel mounts",
      }}
      resource={{
        href: "https://devpost.com/software/toby-autonomous-bipedal-robot",
        label: "Cal Hacks submission on Devpost",
      }}
      engineering={{
        id: "toby-next",
        challenges: [
          "We started the enclosure CAD before the electronics layout was settled, and the body ended up too small for the electronics and wiring. During integration, the servo communication board shorted and damaged the leg servos. We ended the hackathon with a hardware prototype and self-balancing still to test.",
          "For the next revision, I’d reserve space for the electronics and wiring before finalizing the enclosure and bring spare servo hardware. The first milestone is getting the legs and wheels moving reliably on their own. Then we can test closed-loop balancing on flat ground using the wheel encoders and IMU.",
        ],
        tools: "Fusion 360, ESP32, SimpleFOC, MPU-6050",
        skills: "Power distribution, motor control, encoder and IMU integration, and hardware debugging",
      }}
    >
      <section className="project-section" aria-labelledby="toby-electronics">
        <h2 id="toby-electronics"><Text>{"Power, motors, and feedback"}</Text></h2>
        <div className="prose">
          <p><Text>{"An 11.1 V battery feeds two regulators, one supplying 5 V to the control electronics and the other supplying 6 V to the leg servos."}</Text></p>
          <p><Text>{"The ESP32 reads wheel position from magnetic encoders and drives the brushless wheel motors through SimpleFOC drivers. An MPU-6050 measures acceleration and angular velocity. Together, those sensors give a future balance controller feedback on wheel motion and body tilt."}</Text></p>
        </div>
        <ProjectFigure
          image={projectImages.tobyPrototype}
          alt="TOBY hardware prototype with exposed wiring and electronics on a workbench"
          caption="The hardware prototype on the workbench during Cal Hacks"
        />
      </section>
    </ProjectArticle>
  );
}
