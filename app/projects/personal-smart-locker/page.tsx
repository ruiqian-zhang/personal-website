import type { Metadata } from "next";
import { projectBySlug, projectImages } from "../../project-data";
import { ProjectArticle } from "../project-article";

const project = projectBySlug["personal-smart-locker"];
const demoVideoId = "Wga2yM0pkVk";

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

export default function PersonalSmartLocker() {
  return (
    <ProjectArticle
      project={project}
      intro={
        <p>A teammate and I designed and built a keypad-controlled locker for ECE 2804 Integrated Design Project at Virginia Tech. The prototype runs on an ATmega328P microcontroller powered by a single 9 V battery.</p>
      }
      cover={{
        image: projectImages.smartLocker,
        alt: "Breadboard circuit connected to a 12-key keypad and servo, with a 9 V battery beside it",
        caption: "Breadboard prototype with its keypad, servo, and power supply",
      }}
    >
      <section className="project-section" aria-labelledby="locker-controls">
        <h2 id="locker-controls">Keypad and lock control</h2>
        <p>I developed non-blocking keypad scanning, pulse-width modulation (PWM) for the servo, and a finite-state machine for the locking logic. I also implemented salted SHA-256 password hashing, persistent storage, and servo obstruction detection.</p>
      </section>
      <section className="project-section" aria-labelledby="locker-demo">
        <h2 id="locker-demo">Circuit demo</h2>
        <iframe
          className="project-video"
          src={`https://www.youtube-nocookie.com/embed/${demoVideoId}`}
          title="Personal Smart Locker circuit demonstration"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
        />
        <a className="project-resource" href={`https://youtu.be/${demoVideoId}`} target="_blank" rel="noopener noreferrer">
          Watch on YouTube
        </a>
      </section>
      <section className="project-section" aria-labelledby="locker-power">
        <h2 id="locker-power">Power and feedback</h2>
        <p>The microcontroller enters power-down sleep mode while idle, and a buzzer provides audible feedback. Based on the idle-current calculation, I estimated 356 days of battery life.</p>
      </section>
    </ProjectArticle>
  );
}
