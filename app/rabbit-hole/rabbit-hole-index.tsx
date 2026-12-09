import type { Metadata } from "next";
import Link from "next/link";
import { LinkedText, LocalDate, Text } from "../language";
import { rabbitHoleEntries } from "./entries";

export const metadata: Metadata = { title: "Rabbit Hole" };

export default function RabbitHole() {
  return (
    <article className="rabbit-hole-index prose timeline-grid">
      <h1><Text>Rabbit Hole</Text></h1>
      {rabbitHoleEntries.map(entry => (
        <section className="timeline-row" key={entry.href}>
          <p className="timeline-date"><LinkedText id="rabbit-hole-week">Week of <LocalDate {...entry.week} shortMonth compactChinese /></LinkedText></p>
          <div>
            <h2><Link href={entry.href}><Text>{entry.title}</Text></Link></h2>
            <p className="rabbit-hole-excerpt"><Text>{entry.excerpt}</Text></p>
          </div>
        </section>
      ))}
    </article>
  );
}
