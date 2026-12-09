const replays = [
  { id: "launch-pad", label: "Liftoff · Ground replay", videoId: "Tf_UjBMIzNo", start: 20200, color: "#E50914" },
  { id: "launch-onboard", label: "Ascent · SLS cameras", videoId: "mn7WMowM1xY", color: "#F6AE58" },
  { id: "lunar-flyby", label: "Lunar flyby · Flight day 6", videoId: "dS9qqzSF3mI", color: "#6B9CF8" },
  { id: "splashdown", label: "Splashdown · Recovery replay", videoId: "Ua0d7xnPUzo", color: "#51BC9D" },
].map(replay => ({ ...replay, type: "youtube", muted: true, replay: true }));

// Apply the portfolio's archive settings to the separately maintained Vite app.
export function configureArchive(source) {
  let code = source.replaceAll("\r\n", "\n");

  function replace(pattern, replacement) {
    const matches = typeof pattern === "string" ? code.includes(pattern) : pattern.test(code);
    if (!matches) throw new Error(`Mission Control source no longer matches the archive configuration: ${pattern}`);
    code = code.replace(pattern, () => replacement);
  }

  replace(/const DEFAULT_STREAMS = \[[\s\S]*?\n\];/, `const DEFAULT_STREAMS = ${JSON.stringify(replays, null, 2)};
const SPLASHDOWN_MS = Date.parse("2026-04-11T00:07:00Z");`);
  replace('    return `https://www.youtube.com/embed/${stream.videoId}?autoplay=1&mute=1&rel=0&modestbranding=1&controls=1&enablejsapi=1`;',
    '    return `https://www.youtube.com/embed/${stream.videoId}?autoplay=${stream.replay ? 0 : 1}&mute=1&rel=0&modestbranding=1&controls=1&enablejsapi=1${stream.start ? `&start=${stream.start}` : ""}`;');
  replace(/    const splashMs = [^\n]+\n    if \(Date\.now\(\) >= splashMs\) return;\n    const t = setInterval\(\(\) => \{\n      const n = Date\.now\(\);\n      setNow\(n\);\n      if \(n >= splashMs\) clearInterval\(t\);/, `    if (Date.now() >= SPLASHDOWN_MS) return;
    const t = setInterval(() => {
      const n = Math.min(Date.now(), SPLASHDOWN_MS);
      setNow(n);
      if (n === SPLASHDOWN_MS) clearInterval(t);`);
  replace(/  const splashdownMs = [^\n]+\n  const missionOver  = [^\n]+;/, `  const missionOver = now >= SPLASHDOWN_MS;`);
  replace(/    : missionOver \? splashdownMs - target[^\n]*\n/, "");
  replace('  const mode = holdActive ? "hold" : launched ? "launched" : "waiting";',
    '  const mode = missionOver ? "launched" : holdActive ? "hold" : launched ? "launched" : "waiting";');
  replace('onClick={() => setShowEdit(!showEdit)} title="Click to adjust T-0"',
    'onClick={missionOver ? undefined : () => setShowEdit(!showEdit)} title={missionOver ? "Artemis II ended at splashdown" : "Click to adjust T-0"}');
  replace(/            \{holdActive \? "HOLD " : missionOver[^\n]+\n            \{fmt\(missionOver[^\n]+/, `            {missionOver ? "MISSION COMPLETE" : (holdActive ? "HOLD " : launched ? "T+ " : "T- ") + fmt(diff)}`);
  replace('{(targetOverride || holdActive) && (', '{!missionOver && (targetOverride || holdActive) && (');
  replace('{(() => {\n        const originalLiftoffMs', '{!missionOver && (() => {\n        const originalLiftoffMs');
  replace('{showEdit && (', '{!missionOver && showEdit && (');

  replace('t: "2026-04-11T00:07:00Z", confirmed: false', 't: "2026-04-11T00:07:00Z", confirmed: true');
  replace(/(function MilestonesTimeline\(\{ targetOverride \}\) \{\n  const \[now, setNow\]\s+= )useState\(Date\.now\(\)\);/, `function MilestonesTimeline({ targetOverride }) {
  const [now, setNow] = useState(() => Math.min(Date.now(), SPLASHDOWN_MS));`);
  replace('    const id = setInterval(() => setNow(Date.now()), 1000);', `    if (Date.now() >= SPLASHDOWN_MS) return;
    const id = setInterval(() => {
      const n = Math.min(Date.now(), SPLASHDOWN_MS);
      setNow(n);
      if (n === SPLASHDOWN_MS) clearInterval(id);
    }, 1000);`);
  replace('  const offset            = adjustedLiftoffMs - originalLiftoffMs;', `  const archived = now >= SPLASHDOWN_MS;
  const offset = archived ? 0 : adjustedLiftoffMs - originalLiftoffMs;`);
  replace('{launched && <span className="mc-section-badge live" style={{ animation: "pulse 1.2s infinite" }}>LIVE</span>}',
    '{archived ? <span className="mc-section-badge">ARCHIVE</span> : launched && <span className="mc-section-badge live" style={{ animation: "pulse 1.2s infinite" }}>LIVE</span>}');
  replace('              const timeLabel = passed\n                ? `T+${fmtRel(now - ms)}`',
    '              const missionTime = ms - originalLiftoffMs;\n              const timeLabel = archived\n                ? `${confirmed ? "" : "~"}T${missionTime < 0 ? "-" : "+"}${fmtRel(missionTime)}`\n                : passed\n                ? `T+${fmtRel(now - ms)}`');

  replace('          <span className={`mc-stream-dot ${embedUrl ? "live" : "off"}`} />',
    '          <span className={`mc-stream-dot ${embedUrl && !stream.replay ? "live" : "off"}`} />');
  replace('        <div className="mc-stream-actions">', `        <div className="mc-stream-actions">
          {stream.replay && <a className="mc-btn-icon" href={"https://www.youtube.com/watch?v=" + stream.videoId + (stream.start ? "&t=" + stream.start + "s" : "")} target="_blank" rel="noopener noreferrer" aria-label={"Watch " + stream.label + " on YouTube"} title="Watch on YouTube" onClick={e => e.stopPropagation()}>
            <span className="material-symbols-outlined" aria-hidden="true" style={{ fontSize: 15 }}>open_in_new</span>
          </a>}`);
  replace('      const saved = localStorage.getItem("mc-saved-streams");\n      if (saved) return JSON.parse(saved);', `      const saved = localStorage.getItem("mc-archive-streams");
      if (saved) return JSON.parse(saved);
      const previous = JSON.parse(localStorage.getItem("mc-saved-streams") ?? "[]");
      if (Array.isArray(previous) && previous.length) return previous;`);
  return code.replaceAll('localStorage.setItem("mc-saved-streams",', 'localStorage.setItem("mc-archive-streams",')
    .replaceAll('localStorage.removeItem("mc-saved-streams")', 'localStorage.removeItem("mc-archive-streams")');
}
