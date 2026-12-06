export const iemEntry = {
  href: "/rabbit-hole/iems-and-hi-fi-audio/",
  title: "IEMs and hi-fi audio",
  week: { date: "2026-12-07", label: "Dec 7, 2026" },
  excerpt: "I’m curious how much ear tips and fit can change the sound of the same pair of IEMs.",
  note: "I’d like to try a few tracks I know well before comparing different tunings.",
};

export const rabbitHoleEntries = [iemEntry].sort((a, b) => b.week.date.localeCompare(a.week.date));
