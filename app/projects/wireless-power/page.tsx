import type { Metadata } from "next";
import { LinkedText, Text } from "../../language";
import { projectBySlug, projectImages } from "../../project-data";
import { ProjectArticle } from "../project-article";

const project = projectBySlug["wireless-power"];

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

export default function WirelessPowerTransfer() {
  return (
    <ProjectArticle
      project={project}
      intro={<>
        <p><Text>{"At Virginia Tech’s Center for Power Electronics Systems (CPES), I’m modeling a wireless auxiliary supply for gate drivers and sensors in high-voltage converters. I’m comparing PCB winding and relay-coil layouts in simulation to see how they affect coupling, losses, and delivered power."}</Text></p>
        <p><Text>{"I use LTspice for the series–series circuit model and Ansys to characterize the PCB windings."}</Text></p>
        <p><LinkedText id="wirelessPowerMentor">Research mentor: <a href="https://ece.vt.edu/people/profile/zhu0.html"><Text>Dr. Liyan Zhu</Text></a></LinkedText></p>
      </>}
      cover={{
        image: projectImages.wirelessPowerCircuit,
        alt: project.imageAlt,
        caption: "Baseline resonant wireless power transfer circuit",
      }}
      engineering={{
        challenges: ["The PCB winding and relay-coil layouts change coupling, losses, and the power delivered to the load. I’m comparing those trade-offs in simulation for the auxiliary supply."],
        tools: "LTspice, Ansys",
        skills: "Resonant circuit modeling, PCB winding characterization, and loss analysis",
      }}
    />
  );
}
