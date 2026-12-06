import Link from "next/link";
import { LocalDate, Text, LinkedText, LocalImage } from "./language";
import portraitSmall from "./generated-images/rhema-480.webp";
import portraitMedium from "./generated-images/rhema-960.webp";
import portraitLarge from "./generated-images/rhema-1440.webp";
import portraitAvif from "./generated-images/portrait-avif.json";
import foundersPhoto from "./image-sources/about/founders-inc.webp";
import robotPhoto from "./image-sources/about/tesla-robot.webp";
import waferPhoto from "./image-sources/about/silicon-wafer.webp";
import columnsPhoto from "./image-sources/about/stone-columns.webp";
import { projectBySlug } from "./project-data";
import { ProjectList } from "./project-list";
import { TypewriterGreeting } from "./typewriter-greeting";
import { AboutStickers } from "./about-stickers";
import { ProfilePhotoFrame } from "./profile-photo-frame";
import { iemEntry } from "./rabbit-hole/entries";

const stickersEnabled = false;
const aboutPhotos = [
  { image: foundersPhoto, alt: "Rhema Zhang at Founders, Inc." },
  { image: robotPhoto, alt: "Rhema Zhang beside a Tesla humanoid robot" },
  { image: waferPhoto, alt: "Rhema Zhang beside a silicon wafer" },
  { image: columnsPhoto, alt: "Rhema Zhang between stone columns" },
];
const featuredProjects = [
  projectBySlug["analog-ecg"],
  projectBySlug.toby,
  projectBySlug.locker,
  projectBySlug.mepad,
];

type TimelineEntry = {
  title: string;
  organization: string;
  start: { date: string; label: string };
  end?: { date: string; label: string };
};

const selectedExperience: TimelineEntry[] = [
  {
    title: "Undergraduate Researcher",
    organization: "Center for Power Electronic Systems, Virginia Tech",
    start: { date: "2026-09", label: "Sep 2026" },
  },
  {
    title: "Co-Founder and Treasurer",
    organization: "IEEE Power & Energy Society Student Chapter at Virginia Tech",
    start: { date: "2026-09", label: "Sep 2026" },
  },
  {
    title: "Electrical Hardware Engineer",
    organization: "RoboGrinder at Virginia Tech",
    start: { date: "2024-09", label: "Sep 2024" },
  },
  {
    title: "Electrical Hardware Engineer",
    organization: "Competitive Robotics Organization at Virginia Tech",
    start: { date: "2025-09", label: "Sep 2025" },
    end: { date: "2026-05", label: "May 2026" },
  },
];

const education: TimelineEntry[] = [
  {
    title: "Electrical Engineering",
    organization: "Virginia Polytechnic Institute and State University",
    start: { date: "2024-08", label: "Aug 2024" },
  },
];

export default function About() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return (
    <article className="about-page">
      <header className="about-intro">
        <div>
          <TypewriterGreeting />
          <p className="about-subtitle"><Text>{"Electrical Engineering, Class of 2028"}</Text></p>
        </div>
        <ProfilePhotoFrame>
          <picture>
            <source type="image/avif" srcSet={`${basePath}${portraitAvif.small.src} ${portraitAvif.small.width}w, ${basePath}${portraitAvif.medium.src} ${portraitAvif.medium.width}w, ${basePath}${portraitAvif.large.src} ${portraitAvif.large.width}w`} sizes="(max-width: 480px) 435px, (max-width: 666px) 320px, (max-width: 960px) 48vw, 461px" />
            <LocalImage
              className="about-photo about-photo-portrait"
              draggable={false}
              src={portraitMedium.src}
              srcSet={`${portraitSmall.src} ${portraitSmall.width}w, ${portraitMedium.src} ${portraitMedium.width}w, ${portraitLarge.src} ${portraitLarge.width}w`}
              sizes="(max-width: 480px) 435px, (max-width: 666px) 320px, (max-width: 960px) 48vw, 461px"
              alt="Rhema Zhang Portrait"
              width={288}
              height={288}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          {aboutPhotos.map(({ image, alt }) => (
            <LocalImage key={image.src} className="about-photo" alt={alt} src={image.src}
              width={image.width} height={image.height} draggable={false} fetchPriority="low" decoding="async" />
          ))}
        </ProfilePhotoFrame>
      </header>
      <section id="about-me" className="prose" aria-labelledby="about-heading">
        <h2 id="about-heading"><Text>{"About Me"}</Text></h2>
        <p><LinkedText id="bio">I’m a junior at <a className="university-link" href="https://www.vt.edu/" target="_blank" rel="noopener noreferrer"><Text>{"Virginia Tech"}</Text><svg className="university-logo" viewBox="0 0 91 45" aria-hidden="true" focusable="false" fill="currentColor"><path d="M51.03616,1.647A15.44173,15.44173,0,0,0,37.455,9.74063l-3.3221,6.14015-.38618.71385-.37416.69155v0L23.33791,35.83257,6.95743,5.21623h7.28534l5.86662,10.90735,3.0783,5.72325,3.178-5.66855,6.1458-10.96205H37.8239A17.73394,17.73394,0,0,1,42.25837,1.647H30.42075L23.25252,14.43275,16.37549,1.647H1L23.32031,43.36533,35.74487,20.4017l2.05986-3.80707.38618-.71385,2.38924-4.41569q.19527-.361.413-.70464a11.91922,11.91922,0,0,1,9.25634-5.51633q.40569-.02778.81628-.02789H83.59148l-3.28411,6.12089H65.25674l-1.0071,1.89225L50.32392,39.39423h-7.3845L55.15258,16.71182l2.83311-5.26148H43.32978c-.8365,1.323-2.03512,3.56926-2.03512,3.56926H52.01015L36.96406,42.96349H52.46744L67.40026,14.90638H82.44252L89.55691,1.647Z" /></svg></a>. I got into electronics in high school by replacing the switches in my faulty Logitech mouse. These days, I enjoy working on power electronics, PCB design, and robotics.</LinkedText>{" "}<LinkedText id="rabbit-hole-current">Current rabbit hole: <Link href={iemEntry.href}><Text>{iemEntry.title}</Text></Link></LinkedText></p>
        <p><LinkedText id="contact">I’m available for internships and co-ops starting in May 2027. Feel free to reach out at <a href="mailto:rhema@vt.edu">rhema@vt.edu</a>.</LinkedText></p>
      </section>
      <section className="about-projects" aria-labelledby="featured-projects-heading">
        <div className="about-projects-heading">
          <h2 id="featured-projects-heading"><Text>{"Featured Projects"}</Text></h2>
          <Link href="/projects/"><Text>All projects</Text></Link>
        </div>
        <ProjectList headingLevel={3} items={featuredProjects} />
      </section>
      <div className="timeline-grid">
        {[
          { id: "experience", heading: "Experience", entries: selectedExperience },
          { id: "education", heading: "Education", entries: education },
        ].map(({ id, heading, entries }) => (
          <section key={id} className="timeline-section" aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`}><Text>{heading}</Text></h2>
            <ul className="timeline-list">
              {entries.map(({ title, organization, start, end }) => (
                <li className="timeline-row" key={organization}>
                  <p className="timeline-date">
                    <LocalDate date={start.date} label={start.label} />{" – "}
                    {end ? <LocalDate date={end.date} label={end.label} /> : <Text>Present</Text>}
                  </p>
                  <div>
                    <h3><Text>{title}</Text></h3>
                    <p className="experience-organization"><Text>{organization}</Text></p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {stickersEnabled && <AboutStickers />}
    </article>
  );
}

