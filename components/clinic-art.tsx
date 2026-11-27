import { useId, type CSSProperties } from 'react';
import type { AppointmentCategory } from '../content/appointments';
import type { PractitionerMotif } from '../content/practitioners';

// Toe pads, ball, lateral arch and heel. Each character is one square on the Harris mat.
const footRows = [
  '  232          ',
  ' 23332   22    ',
  ' 23332  232 2  ',
  '  232   222 222',
  '   2     2  221',
  '      22     2 ',
  '    2333322   1',
  '   233333333212',
  '  2333333333322',
  ' 23333333333221',
  ' 23333333333221',
  ' 23333223333221',
  '  2221112333221',
  '    11   223221',
  '          22321',
  '          22221',
  '         12221 ',
  '         12221 ',
  '        122221 ',
  '       122222  ',
  '      1233321  ',
  '     12333321  ',
  '     23333322  ',
  '     23333321  ',
  '     23333321  ',
  '      2333321  ',
  '      123321   ',
  '       1221    ',
];

const densityClass: Record<number, string> = {
  1: 'mat-cell-light', 2: 'mat-cell-medium', 3: 'mat-cell-heavy',
};
const stampWidth = 74;
const stampHeight = 140;

type StampProps = {
  foot?: 'left' | 'right';
  density?: 'light' | 'full';
  delay?: number;
};

function Stamp({ foot = 'left', density = 'full', delay }: StampProps) {
  return <g className={delay === undefined ? undefined : 'stride-stamp'}
    transform={foot === 'right' ? `translate(${stampWidth} 0) scale(-1 1)` : undefined}>
    {footRows.flatMap((row, y) => Array.from(row, (level, x) => {
      if (level === ' ') return null;
      const pressure = Number(level);
      const variation = (x * 13 + y * 7) % 11 === 0 ? 1 : 0;
      const shade = Math.max(1, pressure - variation - (density === 'light' ? 1 : 0));
      const style = delay === undefined ? undefined : {
        '--ink-delay': `${delay + (27 - y) * 9 + (x * 13 + y * 47) % 96}ms`,
      } as CSSProperties;
      return <rect key={`${x}-${y}`} x={x * 5} y={y * 5} width={4} height={4}
        className={densityClass[shade]} style={style} />;
    }))}
  </g>;
}

export function MatPrint({ size = 64, foot, density, className }: StampProps & { size?: number; className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox={`0 0 ${stampWidth} ${stampHeight}`}
    width={size * stampWidth / stampHeight} height={size}><Stamp foot={foot} density={density} /></svg>;
}

const sprigLeaves = [
  'M28 43Q27 28 16 18Q30 23 34 42',
  'M40 39Q44 27 57 21Q50 34 44 39',
  'M65 34Q63 17 51 10Q65 13 71 33',
  'M76 32Q83 43 97 43Q92 34 82 31',
  'M100 27Q100 13 92 5Q105 9 107 26',
  'M112 26Q120 38 135 36Q127 27 118 25',
  'M137 22Q139 8 151 3Q149 14 143 21',
  'M151 20Q159 29 174 27Q165 20 157 19',
  'M172 16Q177 8 189 5Q186 12 177 15',
  'M182 15Q198 13 206 8Q196 7 186 12',
];

function Sprig() {
  return <g className="art-line">
    <path d="M5 55C47 28 118 28 190 13" />
    {sprigLeaves.map(path => <path key={path} d={path} />)}
  </g>;
}

export function WillowSprig({ className }: { className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 212 60"><Sprig /></svg>;
}

export function ColumnGuides({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 120 1"
    className={`pointer-events-none absolute inset-0 h-full w-full text-line opacity-35 ${className}`}>
    {Array.from({ length: 13 }, (_, i) => <path key={i} stroke="currentColor" strokeWidth="1"
      vectorEffect="non-scaling-stroke" d={`M${i * 10} 0v1`} />)}
  </svg>;
}

function MatGrid({ id, spacing }: { id: string; spacing: number }) {
  return <pattern id={id} width={spacing} height={spacing} patternUnits="userSpaceOnUse">
    <path d={`M0 ${spacing}V0H${spacing}`} fill="none" stroke="currentColor" strokeWidth="1" className="art-guide" />
  </pattern>;
}

const stride = [
  { x: 155, y: 420, angle: 30, foot: 'left' },
  { x: 317, y: 386, angle: 40, foot: 'right' },
  { x: 440, y: 245, angle: 33, foot: 'left' },
  { x: 597, y: 185, angle: 42, foot: 'right' },
] as const;

export function StrideHero({ className }: { className?: string }) {
  const grid = useId();
  const grain = useId();
  return <svg aria-hidden="true" className={className} viewBox="0 0 788 572" width="788" height="572">
    <defs>
      <MatGrid id={grid} spacing={20} />
      <filter id={grain} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".67" numOctaves="3" stitchTiles="stitch" />
      </filter>
    </defs>
    <rect x="26" y="16" width="754" height="548" className="mat-face" />
    <rect x="26" y="16" width="754" height="548" fill="none" stroke="var(--line)" />
    <rect x="3" y="33" width="768" height="519" className="mat-sheet" stroke="var(--line)" />
    <rect x="44" y="66" width="727" height="441" className="mat-face" />
    <rect x="44" y="66" width="727" height="441" fill={`url(#${grid})`} stroke="var(--line)" />
    <rect x="44" y="66" width="727" height="441" className="mat-grain" filter={`url(#${grain})`} />
    <g className="text-muted" fill="currentColor" fontSize="10" letterSpacing="2">
      <text x="44" y="54">HARRIS MAT</text>
      <text className="mat-caption-right" x="550" y="54">PLANTAR PRESSURE</text>
      <text x="718" y="534">MM</text>
    </g>
    <g className="text-muted opacity-65" fill="currentColor" fontSize="9" fontVariant="tabular-nums">
      {Array.from({ length: 65 }, (_, i) => <g key={i}>
        <path stroke="currentColor" d={`M${48 + i * 10} 508v${i % 10 === 0 ? 12 : i % 2 === 0 ? 8 : 5}`} />
        {i % 10 === 0 && <text x={48 + i * 10} y="534" textAnchor="middle">{i * 5}</text>}
      </g>)}
      {Array.from({ length: 44 }, (_, i) => <g key={i}>
        <path stroke="currentColor" d={`M43 ${506 - i * 10}h-${i % 10 === 0 ? 9 : i % 2 === 0 ? 7 : 4}`} />
        {i % 10 === 0 && <text x="29" y={509 - i * 10} textAnchor="end">{i * 5}</text>}
      </g>)}
    </g>
    <g stroke="var(--muted)" opacity=".55" fill="none">
      <path d="M55 87V77h10m683 0h11v10M55 486v10h10m683 0h11v-10" />
      <path d="M102 467h12m-6-6v12M653 118h12m-6-6v12" />
    </g>
    {stride.map(({ x, y, foot, angle }, i) => <g key={x}
      transform={`translate(${x} ${y}) rotate(${angle}) scale(1.12) translate(-37 -70)`}>
      <Stamp foot={foot} delay={i * 220} />
    </g>)}
    <g transform="translate(712 -45) rotate(112) scale(1.12)" className="text-accent-ink">
      <Sprig />
    </g>
  </svg>;
}

export function MeasureRule({ className = '', minutes }: {
  className?: string;
  minutes?: { end: number; marks: readonly number[] };
}) {
  return minutes
    ? <MinuteMarks className={className} end={minutes.end} marks={minutes.marks} />
    : <MillimetreMarks className={className} />;
}

function MinuteMarks({ className, end, marks }: { className: string; end: number; marks: readonly number[] }) {
  const intervals = Array.from({ length: end / 5 + 1 }, (_, i) => i * 5);
  return <div aria-hidden="true" className={`measure-rule relative h-8 w-full border-b border-line text-muted ${className}`}>
    {intervals.map(minute => {
      const major = marks.includes(minute);
      return <div key={minute} style={{ left: `${minute / end * 100}%` }} className="absolute bottom-0">
        {major && <span className={`absolute bottom-3 text-[.7rem] tabular-nums ${minute === 0 ? 'left-0' : minute === end ? 'right-0' : '-translate-x-1/2'}`}>{minute}</span>}
        <span className={`block border-l border-line ${major ? 'h-2.5' : 'h-1.5'}`} />
      </div>;
    })}
  </div>;
}

function MillimetreMarks({ className }: { className: string }) {
  const id = useId();
  return <svg viewBox="0 0 1200 31" width="1200" height="31" aria-hidden="true"
    className={`measure-rule block h-[31px] w-full text-muted ${className}`} preserveAspectRatio="none">
    <defs><pattern id={id} width="100" height="30" patternUnits="userSpaceOnUse">
      <path d={Array.from({ length: 50 }, (_, i) => `M${i * 2} 0v${i === 0 ? 16 : i % 10 === 0 ? 11 : 4}`).join('')}
        stroke="currentColor" strokeWidth=".7" opacity=".72" />
    </pattern></defs>
    <path d="M0 .5h1200" stroke="var(--line)" />
    <rect width="1200" height="17" fill={`url(#${id})`} />
    <g fill="currentColor" fontSize="9">
      {Array.from({ length: 12 }, (_, i) => <text key={i} x={i * 100 + 4} y="28">{i * 50}</text>)}
    </g>
  </svg>;
}

type IconName = AppointmentCategory | 'clock' | 'calendar' | 'pin' | 'email' | 'phone' | 'check';
const icons: Record<IconName, string> = {
  assessment: 'M8 20c-4 0-4-4-2-7l2-3c1-2 1-4 3-6 2-2 4 0 4 2 0 3-4 5-4 8s0 6-3 6Zm5-6 7 2m-5-8 5-3m-2 2a8 8 0 0 1 2 8',
  treatment: 'M4 19v-6a6 6 0 0 1 12 0v6H4Zm3-6V9m6 4V9M7 13h6M17 4l3 4 2-5m-2 5 1 5',
  surgery: 'M5 20v-8a7 7 0 1 1 14 0v8H5Zm4-1v-2m0-2v-2m0-2V9m3-1h4',
  orthotics: 'M9 22c-4 0-4-4-3-7l1-6c0-4 2-7 6-7 5 0 7 4 5 8l-3 5c-2 4-2 7-6 7Zm6-13c-4 3-5 6-5 10',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-16v6l4 2',
  calendar: 'M4 6h16v15H4zM8 3v6m8-6v6M4 10h16m-8 5v.1',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Zm-7 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  email: 'M3 5h18v14H3zM3 6l9 7 9-7',
  phone: 'm7 3 3 5-2 2c1 3 3 5 6 6l2-2 5 3c-1 4-4 5-8 3C8 18 6 16 4 11 2 7 3 4 7 3Z',
  check: 'm5 12 5 5 9-10',
};

export function Icon({ name, className = '', size = 24 }: { name: IconName; className?: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
    <path className="art-line" d={icons[name]} />
  </svg>;
}

const tools: Record<PractitionerMotif, string> = {
  goniometer: 'M48 152a83 83 0 0 1 165 0H48Zm13 0a70 70 0 0 1 139 0m-70 0 61-50m-61 50V69m-41 10 9 16m-32 8 14 9m90-33-9 16m-83 59h108',
  'nail-nippers': 'M91 164c1-33 18-46 29-64l11-53 16 24-9 35c13 15 33 34 37 58m-56-64c-4-8-14-17-15-32l12-19 4 51Zm17 6-13 47m44 4-29-40m-10-11h1',
  monofilament: 'M45 136l95-46 13 26-95 46zM140 90l45-22 13 26-45 22m39-34c29-14 37-9 44 6m-170 58 20-10m6-3 8-4m6-3 9-4',
  'small-shoe': 'M47 132c25-3 45-12 66-36l16-27c12 16 25 15 44 13l10 32c12 9 20 17 23 30v13H47c-13 0-15-21 0-25Zm-9 15h167m-95-41 20 8m-14-19 20 7m-14-17 19 6',
};

export function LinePortrait({ motif, className }: { motif: PractitionerMotif; className?: string }) {
  const grid = useId();
  return <svg aria-hidden="true" viewBox="0 0 260 185" className={className} width="260" height="185">
    <defs><MatGrid id={grid} spacing={15} /></defs>
    <rect width="260" height="185" className="mat-sheet" />
    <rect x="11" y="11" width="238" height="163" fill={`url(#${grid})`} opacity=".65" />
    <path className="art-line text-muted opacity-55" d="M11 23V11h12m214 0h12v12M11 162v12h12m214 0h12v-12" />
    <path className="art-line text-accent-ink opacity-55" d={tools[motif]} />
    <path className="art-line text-ink" d="M74 158c2-19 12-27 36-35 9-3 10-9 10-16-10-6-18-21-18-35-1-21 10-36 29-36 19 0 30 14 30 34 0 17-8 32-18 39 0 9 5 13 14 16 24 8 32 18 34 33" />
  </svg>;
}

export function LinksMap({ className }: { className?: string }) {
  const grid = useId();
  return <svg role="img" aria-label="Schematic showing Willowstep on the west side of Bruntsfield Links"
    className={className} viewBox="0 0 560 327" width="560" height="327">
    <defs><MatGrid id={grid} spacing={21} /></defs>
    <rect width="560" height="327" className="mat-sheet" />
    <rect width="560" height="327" fill={`url(#${grid})`} opacity=".6" />
    <path fill="var(--pressure)" d="m224 64 166-27 106 27-22 70-43 36-23 59-164 47-22-44-52-50 36-56Z" />
    <g className="art-line text-muted opacity-65">
      <path d="M0 65 152 80 217 54 393 24 560 65m-560 8 153 16 66-26 173-30 168 42M130 327l25-82 7-55 43-69 14-58m-77 264 22-79 7-52 43-68 15-66M0 195l163 6 54 50 22 48 173-53 34-65 48-42 21-82m-515 148 159 6 49 48 26 52 187-57 34-68 49-43 22-83M408 256l37 71m-28-74 38 74M0 268l152-18m-90-173-15 120" />
      <path strokeDasharray="3 4" d="M245 84q73 107 187 71m-239 30q103 5 189-118m-132 188 82-68 104-112" />
    </g>
    <g fill="var(--accent-ink)" opacity=".53">
      {[[245,88],[265,83],[286,81],[318,71],[341,71],[371,65],[398,65],[422,69],[451,82],[465,98],[455,117],[439,130],[416,147],[399,168],[391,189],[379,214],[349,222],[323,226],[296,239],[274,247],[251,241],[238,219],[210,185],[225,158],[239,146],[246,126]].map(([x,y]) =>
        <circle key={x} cx={x} cy={y} r="2.6" />)}
    </g>
    <g fill="var(--muted)" fontSize="12">
      <text x="45" y="182">BRUNTSFIELD PLACE</text>
      <text x="315" y="27" transform="rotate(-10 315 27)">MELVILLE DRIVE</text>
      <text x="342" y="133" textAnchor="middle" fontSize="15" fill="var(--text)">Bruntsfield Links</text>
      <text x="96" y="104" textAnchor="middle" fill="var(--accent-ink)" fontWeight="600">WILLOWSTEP</text>
      <text x="28" y="300" letterSpacing="1">SCHEMATIC</text>
      <text x="519" y="277" textAnchor="middle">N</text>
    </g>
    <path d="M130 112h31l16 15m342 156v25m-5-18 5-7 5 7" className="art-line text-accent-ink" />
    <g transform="translate(164 119)">
      <path d="M18 0a18 18 0 0 0-18 18c0 12 18 25 18 25s18-13 18-25A18 18 0 0 0 18 0Z"
        fill="var(--surface)" stroke="var(--accent-ink)" strokeWidth="1.25" />
      <g transform="translate(12 6) scale(.17)"><Stamp /></g>
    </g>
  </svg>;
}

export function NotFoundArt() {
  const grid = useId();
  return <svg aria-hidden="true" viewBox="0 0 780 328" className="h-auto w-full" width="780" height="328">
    <defs><MatGrid id={grid} spacing={19} /></defs>
    <path d="M5 25h619l-12 29 18 20-15 25 23 19-13 24 25 33-20 14 12 27-18 21 22 25-11 43H5Z"
      fill="var(--surface)" stroke="var(--line)" />
    <path d="M41 55h576l-5 4 17 15-14 25 22 19-12 24 24 33-19 14 12 27-18 21 22 25-2 9H41Z"
      fill={`url(#${grid})`} stroke="var(--line)" />
    <path d="M72 215h480" stroke="var(--accent-ink)" strokeDasharray="2 10" opacity=".6" />
    <g transform="translate(539 224) rotate(33) translate(-37 -115)"><Stamp foot="right" /></g>
    <g fill="var(--muted)" fontSize="10">
      {Array.from({ length: 56 }, (_, i) => <g key={i}>
        <path d={`M${41 + i * 10} 272v${i % 10 === 0 ? 13 : 5}`} stroke="currentColor" opacity=".65" />
        {i % 10 === 0 && <text x={40 + i * 10} y="299">{i * 5}</text>}
      </g>)}
    </g>
    <g transform="translate(625 287) rotate(-45) scale(.73)" className="text-accent-ink"><Sprig /></g>
  </svg>;
}

// ---- Decorations: section edges and backgrounds --------------------------------------------

/** Deterministic 0–1 noise so the static export renders the same art on every build. */
function noise(n: number) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

const inkCell = 7;
const inkRows = 6;
const inkCols = 176;

/** One seamless 1232px tile of mat cells: dense at the base, scattering upward like ink bleeding. */
const inkTile = (() => {
  const tiers: [string, string, string] = ['', '', ''];
  for (let x = 0; x < inkCols; x++) {
    const t = x / inkCols * Math.PI * 2;
    const reach = 2.2 + 1.3 * Math.sin(t * 3 + .6) + .9 * Math.sin(t * 7 + 1.9) + .6 * Math.sin(t * 17 + .4) + .35 * Math.sin(t * 31);
    for (let row = 1; row < inkRows; row++) {
      const left = reach - row + (noise(x * 31 + row * 7) - .5) * 1.6;
      if (left <= 0) continue;
      const tier = left > 1.4 ? 0 : left > .6 ? 1 : 2;
      tiers[tier] += `M${x * inkCell} ${(inkRows - 1 - row) * inkCell}h6v6h-6z`;
    }
  }
  return tiers;
})();

/** A full-width edge of mat cells. Colour it with a text-* class matching the section it joins. */
export function InkEdge({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  const id = useId();
  const height = inkRows * inkCell;
  return <svg aria-hidden="true" width="100%" height={height}
    className={`ink-edge pointer-events-none block w-full ${flip ? '-scale-y-100' : ''} ${className}`}>
    <defs><pattern id={id} width={inkCols * inkCell} height={height} patternUnits="userSpaceOnUse">
      <path d={inkTile[0]} fill="currentColor" />
      <path d={inkTile[1]} fill="currentColor" opacity=".62" />
      <path d={inkTile[2]} fill="currentColor" opacity=".3" />
      <rect y={height - inkCell} width={inkCols * inkCell} height={inkCell + 1} fill="currentColor" />
    </pattern></defs>
    <rect width="100%" height={height} fill={`url(#${id})`} />
  </svg>;
}

type Pad = { cx: number; cy: number; rx: number; ry: number; rotate: number; rings: number };

// Heel, lateral midfoot, ball, hallux and lesser toes on a 600 × 820 left-foot plantar map.
const pressurePads: readonly Pad[] = [
  { cx: 300, cy: 660, rx: 46, ry: 56, rotate: -6, rings: 7 },
  { cx: 372, cy: 470, rx: 20, ry: 46, rotate: -10, rings: 4 },
  { cx: 290, cy: 300, rx: 62, ry: 34, rotate: -9, rings: 7 },
  { cx: 205, cy: 150, rx: 22, ry: 28, rotate: -12, rings: 4 },
  { cx: 282, cy: 132, rx: 12, ry: 14, rotate: 0, rings: 3 },
  { cx: 336, cy: 146, rx: 11, ry: 13, rotate: 6, rings: 3 },
  { cx: 382, cy: 174, rx: 10, ry: 12, rotate: 12, rings: 2 },
  { cx: 418, cy: 210, rx: 9, ry: 10, rotate: 18, rings: 2 },
];

const contourPaths = pressurePads.flatMap((pad, p) => Array.from({ length: pad.rings }, (_, k) => {
  const grow = 1 + k * .62;
  const points = Array.from({ length: 48 }, (_, i) => {
    const a = i / 48 * Math.PI * 2;
    const wobble = 1 + .07 * Math.sin(3 * a + k * .8 + p) + .045 * Math.sin(5 * a + k * 1.7);
    const x = Math.cos(a) * pad.rx * grow * wobble;
    const y = Math.sin(a) * pad.ry * grow * wobble;
    const r = pad.rotate * Math.PI / 180;
    return `${(pad.cx + x * Math.cos(r) - y * Math.sin(r)).toFixed(1)} ${(pad.cy + x * Math.sin(r) + y * Math.cos(r)).toFixed(1)}`;
  });
  return { d: `M${points.join('L')}Z`, inner: k === 0 };
}));

/** Topographic plantar-pressure isobars, used faintly behind headings and bands. */
export function PressureContours({ className = '', foot = 'left' }: { className?: string; foot?: 'left' | 'right' }) {
  return <svg aria-hidden="true" viewBox="0 0 600 820" className={`pressure-contours pointer-events-none ${className}`}>
    <g transform={foot === 'right' ? 'translate(600 0) scale(-1 1)' : undefined} fill="none" stroke="currentColor">
      {contourPaths.map(({ d, inner }) => <path key={d} d={d} strokeWidth={inner ? 1.6 : 1}
        vectorEffect="non-scaling-stroke" />)}
    </g>
  </svg>;
}

const trailSteps = [
  { x: 40, y: 330, angle: -58, foot: 'left' },
  { x: 120, y: 330, angle: -48, foot: 'right' },
  { x: 175, y: 240, angle: -40, foot: 'left' },
  { x: 255, y: 225, angle: -32, foot: 'right' },
  { x: 290, y: 130, angle: -22, foot: 'left' },
  { x: 365, y: 100, angle: -14, foot: 'right' },
] as const;

/** A short walk of small mat prints that crosses a section seam. */
export function StrideTrail({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 420 400" className={`pointer-events-none ${className}`}>
    {trailSteps.map(({ x, y, angle, foot }, i) => <g key={x} opacity={.35 + i * .13}
      transform={`translate(${x} ${y}) rotate(${angle + 90}) scale(.62) translate(-37 -70)`}>
      <Stamp foot={foot} density={i < 2 ? 'light' : 'full'} />
    </g>)}
  </svg>;
}

/** Large single-colour footprints for the background of solid bands. */
export function BandPrints({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 900 300" preserveAspectRatio="xMaxYMid slice"
    className={`ink-mono pointer-events-none ${className}`}>
    {[{ x: 520, y: 210, a: 64, foot: 'left' }, { x: 690, y: 110, a: 72, foot: 'right' }, { x: 860, y: 215, a: 66, foot: 'left' }]
      .map(({ x, y, a, foot }) => <g key={x} transform={`translate(${x} ${y}) rotate(${a}) scale(1.25) translate(-37 -70)`}>
        <Stamp foot={foot as 'left' | 'right'} />
      </g>)}
  </svg>;
}
