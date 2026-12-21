import type { Metadata } from "next";
import { Text } from "../../language";
import gameplay from "../../generated-images/Rosu_Gameplay.webp";
import menu from "../../generated-images/Rosu_Menu.webp";
import selector from "../../generated-images/Rosu_Selector.webp";
import { projectBySlug } from "../../project-data";
import { ProjectArticle, ProjectFigure } from "../project-article";

const project = projectBySlug.rosu;

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

export default function Rosu() {
  return (
    <ProjectArticle
      project={project}
      intro={<p><Text>rosu! is a version of my portfolio styled after the song select menu in the rhythm game osu!. You can browse my projects or play one of the bundled beatmaps.</Text></p>}
      cover={{ image: selector, alt: project.imageAlt, caption: "The project selector in rosu!" }}
      resource={{ href: "https://rosu.ruiqian.dev/", label: "Open rosu!" }}
      source="https://github.com/ruiqian-zhang/rosu"
      engineering={{
        challenges: [
          "The biggest challenge was running the game at a high frame rate. The notes and cursor are redrawn on every frame, so I used a canvas that the browser can accelerate with the GPU. In my tests, the game held 144 frames per second in both Chrome and Firefox.",
          "Frames still dropped on the first few hits while the artwork was being sent to the GPU. The game now draws every sprite once on the preparation screen, so everything is ready before the song starts.",
        ],
        tools: "Vanilla JavaScript, Vite, Canvas 2D, and Web Audio",
        skills: "Interface design, game development, audio, and responsive layouts",
      }}
    >
      <section className="project-section" aria-labelledby="rosu-inspiration">
        <h2 id="rosu-inspiration"><Text>Inspiration</Text></h2>
        <div className="prose">
          <p><Text>I started playing osu! again after a few years, and it instantly brought back memories. In 2021, I spent my days farming pp (performance points) and playing with my friends. I reached a five-digit rank and peaked at around 60,000th globally. I still remember how excited I was to get my first 300 pp play.</Text></p>
          <p><Text>Looking back, most of my hobbies stemmed from osu!. It introduced me to J-pop, Japanese alternative rock, and anime. It even got me into first-person shooters, because I thought of osu! as an aim trainer.</Text></p>
          <p><Text>All of that nostalgia gave me an idea. Why not create a page that shows off my projects in an osu!-style menu?</Text></p>
        </div>
        <ProjectFigure image={menu} alt="rosu! main menu with purple play, orange support, green browse, and pink exit buttons beside the rosu! logo" caption="The main menu in rosu!" />
      </section>
      <section className="project-section" aria-labelledby="rosu-beatmaps">
        <h2 id="rosu-beatmaps"><Text>Projects and beatmaps</Text></h2>
        <div className="prose">
          <p><Text>My projects and the beatmaps share one list that you can search, sort, and group. The beatmaps support mods, replays, and local leaderboards.</Text></p>
          <p><Text>rosu! is a fan-made project and is not affiliated with osu! or ppy.</Text></p>
        </div>
        <ProjectFigure image={gameplay} alt="rosu! gameplay with hit circles, a combo counter, score, and accuracy" caption="Beatmap gameplay in rosu!" />
      </section>
    </ProjectArticle>
  );
}
