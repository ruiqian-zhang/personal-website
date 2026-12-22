// Fixed seeds keep the ink texture stable through navigation and hydration.
function grain(seed: number) {
  let value = (seed ^ 0x9e3779b9) >>> 0;
  value = Math.imul(value ^ (value >>> 16), 0x21f0aaad);
  value = Math.imul(value ^ (value >>> 15), 0x735a2d97);
  return ((value ^ (value >>> 15)) >>> 0) / 4294967296;
}

function InkLine({ length, seed, transform }: { length: number; seed: number; transform?: string }) {
  const steps = Math.ceil(length / 2);
  const edge = (side: number) => Array.from({ length: steps + 1 }, (_, index) => {
    const t = index / steps;
    const taper = Math.min(1, t * 9, (1 - t) * 9);
    const pressure = .18 + .65 * grain(seed + Math.floor(index / 7));
    const width = (pressure + grain(seed + index * 3 + side) * .48) * taper;
    const drift = Math.sin(t * 8 + seed) * .4;
    return `${(t * length).toFixed(2)},${(drift + side * width).toFixed(2)}`;
  });
  return <g transform={transform}>
    <path d={`M${edge(1).join("L")}L${edge(-1).reverse().join("L")}Z`} />
    {/* Dry-brush fragments alongside the main impression. */}
    <path d={`M${length * .12} 1.6l${length * .16} -.3m${length * .24} -2.6l${length * .13} .2`} fill="none" stroke="currentColor" strokeWidth=".35" opacity=".3" />
  </g>;
}

// Smooth noise from -1 to 1, so a pencil line drifts instead of jittering.
function wobble(position: number, seed: number) {
  const index = Math.floor(position);
  const t = position - index;
  const from = grain(seed + index * 53);
  return (from + (grain(seed + (index + 1) * 53) - from) * t * t * (3 - 2 * t)) * 2 - 1;
}

function PencilStroke({ start, end, y, seed, opacity }: { start: number; end: number; y: number; seed: number; opacity: number }) {
  const steps = Math.max(2, Math.ceil((end - start) / 2));
  const edge = (side: number) => Array.from({ length: steps + 1 }, (_, index) => {
    const x = start + (end - start) * index / steps;
    const taper = Math.min(1, .3 + Math.min(index, steps - index) * .25);
    const width = (.16 + .2 * (wobble(x / 11, seed + 5) + 1) + .16 * grain(seed + index * 3 + side)) * taper;
    const drift = wobble(x / 38, seed) * .95 + wobble(x / 9, seed + 11) * .28;
    return `${x.toFixed(2)},${(y + drift + side * width).toFixed(2)}`;
  });
  return <path d={`M${edge(1).join("L")}L${edge(-1).reverse().join("L")}Z`} opacity={opacity} />;
}

/** Handwriting guide lines behind the Thai menu labels. */
export function PencilRules({ label }: { label: string }) {
  const seed = Array.from(label).reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
  const inset = (index: number) => Number((grain(seed + index) * 5).toFixed(2));
  const dashes: { start: number; end: number }[] = [];
  for (let x = inset(3), index = 0; x < 284; index++) {
    const end = x + 3.5 + grain(seed + index * 17) * 3;
    dashes.push({ start: x, end });
    x = end + 3 + grain(seed + index * 23) * 2.5;
  }
  return <svg className="menu-pencil-rules" viewBox="0 0 288 32" preserveAspectRatio="none" aria-hidden="true">
    {[0, 32].map((y, line) => <g key={y}>
      <PencilStroke start={inset(line)} end={288 - inset(line + 7)} y={y} seed={seed + line * 101} opacity={.75} />
      {/* A lighter second pass that only partly follows the first. */}
      {[0, 1, 2].map(pass => {
        const start = pass * 96 + grain(seed + line * 41 + pass * 7) * 34;
        return <PencilStroke key={pass} start={start} end={start + 34 + grain(seed + line * 43 + pass * 11) * 26} y={y + .5} seed={seed + line * 101 + pass * 31 + 19} opacity={.45} />;
      })}
    </g>)}
    {dashes.map(({ start, end }, index) => <PencilStroke key={index} start={start} end={end} y={16} seed={seed + 211} opacity={Number((.4 + grain(seed + index * 29) * .35).toFixed(2))} />)}
  </svg>;
}

export function MenuLettering({ label, language, columns, corner, fadeUpperRight = true, showBlankCell = false }: {
  label: string;
  language: string;
  columns: number;
  corner?: "start" | "end";
  fadeUpperRight?: boolean;
  showBlankCell?: boolean;
}) {
  const letters = Array.from(language === "en" ? label.toUpperCase() : label);
  const cellCount = Math.max(columns, letters.length);
  const inkColumns = language.startsWith("zh-") ? cellCount : Math.min(cellCount, letters.length + (showBlankCell ? 1 : 0));
  const width = inkColumns * 40;
  const topExtension = corner === "start" ? 32 : 0;
  const bottomExtension = corner === "end" ? 34 : 0;
  const fadeId = `menu-upper-right-${label.toLowerCase().replace(/\s+/g, "-")}`;
  const seed = letters.reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
  return <span className="mobile-menu-title" lang={language} aria-hidden="true">
    <svg className="menu-ink-grid" viewBox={`0 0 ${cellCount * 40} 40`} preserveAspectRatio="none" aria-hidden="true">
      {fadeUpperRight && <defs>
        <radialGradient id={`${fadeId}-gradient`} gradientUnits="userSpaceOnUse" cx={width} cy="0" r={corner === "end" ? 40 : 64}>
          <stop offset="0" stopColor="#111" />
          <stop offset=".35" stopColor="#444" />
          <stop offset=".75" stopColor="#ccc" />
          <stop offset="1" stopColor="white" />
        </radialGradient>
        <mask id={`${fadeId}-mask`} maskUnits="userSpaceOnUse" x="-40" y="-40" width="400" height="120">
          <rect x="-40" y="-40" width="400" height="120" fill={`url(#${fadeId}-gradient)`} />
        </mask>
      </defs>}
      <g mask={fadeUpperRight ? `url(#${fadeId}-mask)` : undefined}>
      <InkLine length={width + topExtension} seed={seed} transform={`translate(${-topExtension} 0)`} />
      <InkLine length={width + bottomExtension} seed={seed + 17} transform="translate(0 40)" />
      {Array.from({ length: inkColumns + 1 }, (_, index) => {
        const topBleed = index === 0 ? topExtension : 0;
        const bottomBleed = index === inkColumns ? bottomExtension : 0;
        return <InkLine key={index} length={40 + topBleed + bottomBleed} seed={seed + index * 23} transform={`translate(${index * 40 + (grain(seed + index * 7) - .5) * .8} -${topBleed}) rotate(90)`} />;
      })}
      {Array.from({ length: inkColumns * 7 }, (_, index) => {
        const junction = Math.floor(grain(seed + index * 13) * (inkColumns + 1)) * 40;
        const x = junction + (grain(seed + index * 19) - .5) * 12;
        const y = (index % 2 ? 40 : 0) + (grain(seed + index * 29) - .5) * 14;
        return <ellipse key={index} cx={x} cy={y} rx={.2 + grain(seed + index * 31) * .6} ry={.19 + grain(seed + index * 37) * .4} opacity={.12 + grain(seed + index * 41) * .36} />;
      })}
      </g>
    </svg>
    {Array.from({ length: cellCount }, (_, index) => <span className="mobile-menu-letter" key={index}>{letters[index]}</span>)}
  </span>;
}
