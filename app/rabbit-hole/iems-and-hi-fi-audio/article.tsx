import type { Metadata } from "next";
import { ArticleNavigation } from "../../article-navigation";
import { LinkedText, LocalDate, Text } from "../../language";
import { iemEntry, rabbitHoleEntries } from "../entries";

export const metadata: Metadata = { title: iemEntry.title };

export default function IemsAndHiFiAudio() {
  const nextEntry = rabbitHoleEntries[rabbitHoleEntries.indexOf(iemEntry) + 1];

  return (
    <>
      <article className="prose">
        <header>
          <p className="rabbit-hole-week"><LinkedText id="rabbit-hole-week">Week of <LocalDate {...iemEntry.week} shortMonth compactChinese /></LinkedText></p>
          <h1><Text>{iemEntry.title}</Text></h1>
        </header>
        <p><Text>{iemEntry.excerpt}</Text>{" "}<Text>{iemEntry.note}</Text></p>
      </article>
      <ArticleNavigation
        label="Entry navigation"
        back={{ href: "/rabbit-hole/", label: "All entries" }}
        next={nextEntry && { href: nextEntry.href, label: "Next entry", title: nextEntry.title }}
      />
    </>
  );
}
