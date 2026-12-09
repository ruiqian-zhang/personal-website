export const iemEntry = {
  href: "https://en.wikipedia.org/wiki/In-ear_monitor",
  title: "IEMs and hi-fi audio",
  week: { date: "2026-12-07", label: "Dec 7, 2026" },
  excerpt: "",
  note: "",
};

export const rabbitHoleEntries = [iemEntry].sort((a, b) => b.week.date.localeCompare(a.week.date));
