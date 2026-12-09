import { LocalDate, Text, LinkedText } from "../../language";
import type { Metadata } from "next";
import underside from "../../generated-images/MePad_PCB_Underside.webp";
import finalRouting from "../../generated-images/MePad_PCB_Final_Routing.webp";
import { projectBySlug, projectImages } from "../../project-data";
import { ProjectArticle, ProjectFigure } from "../project-article";

const project = projectBySlug.mepad;

export const metadata: Metadata = {
  title: project.title,
  description: "Designing a programmable USB macro keypad: layout, switch matrix, firmware, and PCB development.",
};

export default function MePad() {
  return (
    <ProjectArticle
      project={project}
      outline={[
        ["requirements-heading", "Design requirements"],
        ["dev-log-heading", "Development log"],
        ["engineering-challenges", "Engineering challenges"],
      ]}
      intro={<p><Text>{"My take on a programmable USB macro keypad. I’m exploring the entire product development process, from identifying user needs to hardware design and software implementation."}</Text></p>}
      engineering={{
        challenges: ["The switch matrix reduced the number of controller pins needed for the keys. I added diodes to prevent ghosting and revised the microcontroller placement to improve the routing."],
        tools: "Keyboard Layout Editor, kbfirmware.com, EasyEDA, Autodesk Fusion 360",
        skills: "Switch matrix design, keyboard firmware, footprint design, and PCB routing",
      }}
    >
      <section className="project-section" aria-labelledby="requirements-heading">
        <h2 id="requirements-heading"><Text>{"Design requirements"}</Text></h2>
        <ul className="project-requirements">
          <li><Text>{"Compact design"}</Text></li>
          <li><Text>{"Hot-swappable switches"}</Text></li>
          <li><Text>{"Audio controls"}</Text></li>
          <li><Text>{"Two USB ports"}</Text></li>
          <li><Text>{"Multiple switches"}</Text></li>
          <li><Text>{"Low cost"}</Text></li>
        </ul>
      </section>
      <section className="project-section" aria-labelledby="dev-log-heading">
        <h2 id="dev-log-heading"><Text>{"Development log"}</Text></h2>
        <section className="dev-entry" aria-labelledby="mepad-day-1">
          <h3 id="mepad-day-1"><Text>{"Entry 1: Layout design"}</Text></h3>
          <LocalDate date="2026-01-03" label="Jan 3, 2026" />
          <div className="prose">
            <p><Text>{"I started the project on a whim, researching and taking inspiration from online resources such as Bilibili."}</Text></p>
            <p><LinkedText id="keyLayout">I set the initial layout using <a href="http://keyboard-layout-editor.com" target="_blank" rel="noopener noreferrer">keyboard-layout-editor.com</a>. The plan is nine regular switch keys and two rotary knobs: one for audio controls and one for scrolling through webpages or Premiere Pro timelines.</LinkedText></p>
          </div>
          <ProjectFigure
            image={projectImages.layout}
            alt="MePad layout drawing with a three-by-three key grid and two rotary knobs"
            caption="First layout for the keys and rotary knobs"
          />
        </section>
        <section className="dev-entry" aria-labelledby="mepad-day-2">
          <h3 id="mepad-day-2"><Text>{"Entry 2: PCB schematics & firmware"}</Text></h3>
          <LocalDate date="2026-01-05" label="Jan 5, 2026" />
          <ul className="project-notes">
            <li><Text>{"Learned to optimize microcontroller connections with a switch matrix."}</Text></li>
            <li><Text>{"Implemented diodes to prevent input ghosting."}</Text></li>
            <li><LinkedText id="firmware">Built initial keyboard firmware with <a href="https://kbfirmware.com" target="_blank" rel="noopener noreferrer">kbfirmware.com</a>.</LinkedText></li>
            <li><Text>{"Designed the PCB footprint using Autodesk Fusion 360, with knob dimensions of 15 mm at the top and 32 mm at the bottom."}</Text></li>
            <li><Text>{"Finished the EasyEDA schematics around an ATmega32U4 microcontroller."}</Text></li>
          </ul>
          <ProjectFigure image={projectImages.matrix} alt="Diagram of the MePad switch connections arranged in rows and columns" caption="MePad switch matrix" />
          <ProjectFigure image={projectImages.schematic} alt="EasyEDA schematic showing the controller and keypad circuitry" caption="Circuit schematic for the ATmega32U4 board" />
        </section>
        <section className="dev-entry" aria-labelledby="mepad-day-3">
          <h3 id="mepad-day-3"><Text>{"Entry 3: Component placement"}</Text></h3>
          <LocalDate date="2026-01-06" label="Jan 6, 2026" />
          <p><Text>{"I started placing components on the board and checking that they fit within the planned housing."}</Text></p>
          <ProjectFigure image={projectImages.placement} alt="Unrouted PCB with components placed within the board outline" caption="Initial PCB component placement" />
        </section>
        <section className="dev-entry" aria-labelledby="mepad-day-4">
          <h3 id="mepad-day-4"><Text>{"Entry 4: PCB wiring"}</Text></h3>
          <LocalDate date="2026-01-09" label="Jan 9, 2026" />
          <p><Text>{"I started wiring and routing the PCB."}</Text></p>
          <ProjectFigure image={projectImages.routing} alt="PCB editor view with traces running between switch and controller footprints" caption="First routing pass" />
        </section>
        <section className="dev-entry" aria-labelledby="mepad-day-5">
          <h3 id="mepad-day-5"><Text>{"Entry 5: Continued PCB wiring"}</Text></h3>
          <LocalDate date="2026-03-07" label="Mar 7, 2026" />
          <p><Text>{"I changed the microcontroller layout and improved the routing."}</Text></p>
          <ProjectFigure image={projectImages.revisedRouting} alt="Updated PCB layout with changed microcontroller placement and traces" caption="Revised microcontroller layout and routing" />
        </section>
        <section className="dev-entry" aria-labelledby="mepad-day-6">
          <h3 id="mepad-day-6"><Text>Entry 6: PCB routing complete</Text></h3>
          <LocalDate date="2026-06-07" label="June 7, 2026" />
          <p><Text>I completed all PCB routing, added copper pours and vias, and surrounded each crystal oscillator with a wall of ground vias for isolation.</Text></p>
          <ProjectFigure
            image={finalRouting}
            alt="Completed MePad PCB layout showing top and bottom traces, vias, and ground via fences around both crystal oscillators"
            caption="Completed PCB routing"
          />
          <ProjectFigure image={underside} alt="3D render of the MePad PCB underside showing USB-C connectors, integrated circuits, and nine switch footprints" caption="3D view of the PCB underside" />
        </section>
      </section>
    </ProjectArticle>
  );
}
