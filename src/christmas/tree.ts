// A Christmas night made of letters.
// Nothing here is an image: every star, needle, and wagon is a
// character on a grid, and the nearest one wins its cell.

import { ALPHABET } from './font';

const TAU = Math.PI * 2;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

// The needles spell these words, row by row.
const WORDS = 'MERRY.CHRISTMAS.FROHE.WEIHNACHTEN.GIÁNG.SINH.AN.LÀNH.';

const INKS = {
  needle: [62, 206, 108],
  bark: [160, 108, 70],
  gold: [255, 204, 92],
  red: [244, 72, 72],
  blue: [92, 146, 255],
  white: [236, 242, 255],
  night: [120, 140, 200],
  mint: [84, 240, 170],
  teal: [60, 200, 214],
  violet: [166, 112, 255],
  pink: [255, 122, 196],
} as const;

type Ink = keyof typeof INKS;
type Vec = [number, number, number];
const INK_NAMES = Object.keys(INKS) as Ink[];
const INK = Object.fromEntries(INK_NAMES.map((n, i) => [n, i])) as Record<Ink, number>;
const RAINBOW: Ink[] = ['red', 'gold', 'mint', 'teal', 'blue', 'violet', 'pink'];

// Who works when, in seconds.
export const STAGES = [
  { name: 'galaxy', from: 0, to: 2.4 },
  { name: 'growTrunk', from: 2.4, to: 3.2 },
  { name: 'growNeedles', from: 3.2, to: 6.8 },
  { name: 'hangGarland', from: 6.8, to: 9 },
  { name: 'hangBaubles', from: 9, to: 10.2 },
  { name: 'wrapGifts', from: 10.2, to: 11.2 },
  { name: 'raiseStar', from: 11.2, to: 12 },
  { name: 'writeGreeting', from: 12, to: 14 },
] as const;

export const DONE = 14.4;
const STAR_LIT = 12;
const FLIGHT = 1.3; // seconds from the galaxy to the tree
const SHOW = 6.9; // seconds away from home after a transformation

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (t: number) => t * t * (3 - 2 * t);
const when = (name: string) => STAGES.find((s) => s.name === name)!;

// Seeded, so everybody gets the same tree.
function dice(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = dice(24);
const pick = <T>(list: readonly T[], i: number) => list[Math.floor(i) % list.length];

interface Dot {
  at: Vec;
  normal: Vec;
  ink: Ink;
  born: number; // when it lands
  glyph: string; // '' takes the letter from WORDS
  shade: number;
  still: boolean; // does not turn with the tree
  spot: [number, number, number]; // radius, angle, height in the galaxy
  figures: Vec[]; // its place in the heart, the snowflake, and the year
  gift: number; // which gift it belongs to, or -1
  lid: number; // on a lid: 1 to 3, from the left edge to the right one
}
interface Bulb {
  at: Vec;
  ink: Ink;
  born: number;
  phase: number;
  up: number;
}

const dots: Dot[] = [];
const bulbs: Bulb[] = [];

// Three spiral arms with a dense heart.
function galaxy(): [number, number, number] {
  const r = 0.15 + 3.3 * rand() ** 0.8;
  const arm = (Math.floor(rand() * 3) * TAU) / 3;
  const angle = arm + r * 1.7 + (rand() - 0.5) * (1.6 / (0.6 + r));
  const height = (rand() - 0.5) * (0.7 / (0.7 + r));
  return [r, angle, height];
}

function heart(): Vec {
  const t = rand() * TAU;
  const s = Math.sqrt(rand());
  const x = 16 * Math.sin(t) ** 3;
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  const side = rand() < 0.5 ? -1 : 1;
  return [x * s * 0.085, 1.75 + y * s * 0.085, side * 0.45 * Math.sqrt(1 - s * s)];
}

function snowflake(): Vec {
  const a = (Math.floor(rand() * 6) * TAU) / 6 + TAU / 12;
  let [along, across] = [rand() * 1.55, 0];
  if (rand() < 0.62) {
    // Two twigs on every arm, at three places.
    const place = Math.floor(rand() * 3);
    const twig = rand() * (0.52 - 0.12 * place);
    along = 0.42 + place * 0.4 + twig * 0.5;
    across = twig * 0.87 * (rand() < 0.5 ? -1 : 1);
  }
  across += (rand() - 0.5) * 0.07;
  const [c, s] = [Math.cos(a), Math.sin(a)];
  return [along * c - across * s, 1.6 + along * s + across * c, (rand() - 0.5) * 0.12];
}

// In December, look ahead to the new year.
const today = new Date();
export const YEAR = String(today.getFullYear() + (today.getMonth() === 11 ? 1 : 0));
const YEAR_PIXELS = [...YEAR].flatMap((digit, i) =>
  ALPHABET[digit].flatMap((bits, y) =>
    [0, 1, 2, 3, 4].filter((x) => (bits >> (4 - x)) & 1).map((x) => [i * 6.8 + x, y]),
  ),
);
const YEAR_PIXEL = 0.122;
function year(): Vec {
  const [x, y] = pick(YEAR_PIXELS, rand() * YEAR_PIXELS.length);
  return [(x + rand() - 12.7) * YEAR_PIXEL, 2.5 - (y + rand()) * 0.32, (rand() - 0.5) * 0.06];
}

const FIGURES = ['heart', 'snowflake', 'year', 'galaxy'] as const;

function put(at: Vec, normal: Vec, ink: Ink, born: number, more: Partial<Dot> = {}) {
  const figures = [heart(), snowflake(), year()];
  const base = { glyph: '', shade: 1, still: false, spot: galaxy(), figures, gift: -1, lid: 0 };
  dots.push({ at, normal, ink, born, ...base, ...more });
}

// The tree is a stack of skirts. up = 0 is the lowest one.
const SKIRTS = 8;
const rimRadius = (up: number) => mix(1.2, 0.24, up ** 0.85);
const rimHeight = (up: number) => mix(0.42, 2.1, up);

function growTrunk() {
  const { from, to } = when('growTrunk');
  for (let i = 0; i < 1400; i++) {
    const a = rand() * TAU;
    const h = rand();
    const n: Vec = [Math.cos(a), 0, Math.sin(a)];
    put([n[0] * 0.12, h * 0.75, n[2] * 0.12], n, 'bark', mix(from, to, h), { glyph: '|' });
  }
}

function growNeedles() {
  const { from, to } = when('growNeedles');
  for (let k = 0; k < SKIRTS; k++) {
    const up = k / (SKIRTS - 1);
    const branches = Math.round(mix(15, 6, up));
    const rise = mix(0.62, 0.5, up);
    const count = 500 + 5600 * rimRadius(up) ** 2;
    for (let i = 0; i < count; i++) {
      const a = rand() * TAU;
      const s = Math.sqrt(rand()); // 0 at the trunk, 1 at the tip
      const wave = Math.cos(branches * a + k * 2.1);
      const r = rimRadius(up) * s * (1 + 0.09 * wave * s);
      const y = rimHeight(up) + rise * (1 - s) ** 1.5 - 0.05 * wave * s;
      const wild = () => (rand() - 0.5) * 0.7;
      const n: Vec = [Math.cos(a) + wild(), 0.55 + wild(), Math.sin(a) + wild()];
      const snow = s > 0.86 && rand() < 0.2;
      const born = mix(from, to, clamp((y - 0.35) / 2.25));
      put([r * Math.cos(a), y, r * Math.sin(a)], n, snow ? 'white' : 'needle', born, {
        shade: mix(0.28, 1, s * s),
      });
    }
  }
}

const TURNS = 6;
function onGarland(up: number, out = 0.05): Vec {
  const a = up * TURNS * TAU;
  const r = rimRadius(up) + out;
  const slack = 0.035 * Math.sin(a * 6);
  return [r * Math.cos(a), rimHeight(up) + 0.08 + slack, r * Math.sin(a)];
}

function hangGarland() {
  const { from, to } = when('hangGarland');
  const steps = 2800;
  for (let i = 0; i < steps; i++) {
    const up = i / steps;
    const at = onGarland(up);
    const born = mix(from, to, up);
    put(at, [at[0], 0.3, at[2]], 'gold', born, { glyph: '~', shade: 0.85 });
    if (i % 26) continue;
    const ink = pick(['gold', 'white', 'red', 'gold', 'blue', 'pink'] as const, i / 26);
    bulbs.push({ at, ink, born, phase: rand() * TAU, up });
  }
}

function hangBaubles() {
  const { from, to } = when('hangBaubles');
  const total = 30;
  for (let b = 0; b < total; b++) {
    const up = (b % (SKIRTS - 1)) / (SKIRTS - 1);
    const a = b * GOLDEN;
    const r = rimRadius(up) * 1.02;
    const size = mix(0.1, 0.07, up);
    const ink = pick(['red', 'gold', 'blue', 'red', 'violet', 'white'] as const, b);
    for (let i = 0; i < 170; i++) {
      const y = 1 - (2 * (i + 0.5)) / 170;
      const ring = Math.sqrt(1 - y * y);
      const n: Vec = [ring * Math.cos(i * GOLDEN), y, ring * Math.sin(i * GOLDEN)];
      const at: Vec = [
        r * Math.cos(a) + n[0] * size,
        rimHeight(up) - 0.06 + n[1] * size,
        r * Math.sin(a) + n[2] * size,
      ];
      put(at, n, ink, mix(from, to, b / total), { glyph: '@', shade: 1.15 });
    }
  }
}

// Dots on five sides of a box: four walls and a lid.
function box(count: number, half: Vec, draw: (p: Vec, n: Vec, u: number, v: number) => void) {
  for (let i = 0; i < count; i++) {
    const u = rand() * 2 - 1;
    const v = rand() * 2 - 1;
    const lid = i % 5 === 4;
    const w = ((i % 5) * TAU) / 4;
    const n: Vec = lid ? [0, 1, 0] : [Math.round(Math.cos(w)), 0, Math.round(Math.sin(w))];
    const p: Vec = lid ? [u, 1, v] : [n[0] - n[2] * u, v, n[2] + n[0] * u];
    draw([p[0] * half[0], p[1] * half[1], p[2] * half[2]], n, u, lid ? v : 1);
  }
}

interface Gift {
  angle: number;
  far: number;
  size: number;
  paper: Ink;
  ribbon: Ink;
}
const PAPERS: [Ink, Ink][] = [
  ['red', 'gold'], ['blue', 'white'], ['white', 'red'], ['violet', 'gold'], ['mint', 'red'],
  ['red', 'white'], ['gold', 'red'], ['teal', 'gold'], ['pink', 'white'], ['blue', 'gold'],
];
const gifts: Gift[] = PAPERS.map(([paper, ribbon], g) => ({
  angle: (g / PAPERS.length) * TAU + 0.3,
  far: g % 2 ? 1.16 : 1.04,
  size: [0.38, 0.29, 0.34, 0.27, 0.32][g % 5],
  paper,
  ribbon,
}));

function wrapGifts() {
  const { from, to } = when('wrapGifts');
  gifts.forEach(({ angle, far, size, paper, ribbon }, g) => {
    const h = size / 2;
    const [ax, az] = [Math.cos(angle), Math.sin(angle)];
    const born = mix(from, to, g / gifts.length);
    const stick = (p: Vec, n: Vec, tied: boolean, lid: boolean, glyph: string) => {
      const lean = clamp((az * p[0] - ax * p[2]) / size + 0.5);
      put([ax * far + p[0], h + p[1], az * far + p[2]], n, tied ? ribbon : paper, born, {
        glyph,
        shade: lid ? 1.2 : 0.95,
        gift: g,
        lid: lid ? 1 + 2 * lean : 0,
      });
    };
    box(1100, [h, h, h], (p, n, u, v) => {
      const tied = Math.abs(u) < 0.2 || Math.abs(v) < 0.2;
      stick(p, n, tied, p[1] > h * 0.5, tied ? '+' : '#');
    });
    // A bow: two loops of ribbon.
    for (let i = 0; i < 120; i++) {
      const a = (i / 60) * TAU;
      const side = i < 60 ? 1 : -1;
      const out = side * (0.055 + 0.05 * Math.cos(a));
      stick([az * out, h + 0.05 + 0.04 * Math.sin(a), -ax * out], [ax, 0.5, az], true, true, side > 0 ? 'b' : 'd');
    }
  });
}

const STAR_AT: Vec = [0, 2.8, 0];
function raiseStar() {
  const { from, to } = when('raiseStar');
  const [tip, notch, fifth] = [0.36, 0.15, TAU / 5];
  const [ny, nx] = [notch * Math.sin(fifth / 2), notch * Math.cos(fifth / 2)];
  for (let i = 0; i < 1600; i++) {
    const a = rand() * TAU;
    // Angle to the nearest tip, then the edge from tip to notch.
    const b = Math.abs(a - Math.round(a / fifth) * fifth);
    const edge = (tip * ny) / (ny * Math.cos(b) + (tip - nx) * Math.sin(b));
    const r = edge * Math.sqrt(rand());
    const at: Vec = [r * Math.sin(a), STAR_AT[1] + r * Math.cos(a), 0.05];
    put(at, [0, 0.4, 1], 'gold', mix(from, to, rand()), { glyph: '*', shade: 1.5, still: true });
  }
}

const ISLAND = 1.95;
function spreadSnow() {
  for (let i = 0; i < 3600; i++) {
    const a = rand() * TAU;
    const r = ISLAND * Math.sqrt(rand());
    put([r * Math.cos(a), 0, r * Math.sin(a)], [0, 1, 0], 'white', 0.4 + r * 0.7, {
      glyph: rand() < 0.35 ? ':' : '.',
      shade: mix(0.7, 0.35, r / ISLAND),
    });
  }
}

spreadSnow();
growTrunk();
growNeedles();
hangGarland();
hangBaubles();
wrapGifts();
raiseStar();

const TRACK = 1.56;
const wagons: { at: Vec; normal: Vec; ink: Ink; glyph: string }[][] = [];
function buildTrain() {
  const paint: Ink[] = ['red', 'mint', 'blue', 'gold'];
  paint.forEach((ink, w) => {
    const car: (typeof wagons)[number] = [];
    const add = (half: Vec, mid: Vec, color: Ink, glyph: string, count: number) =>
      box(count, half, (p, n) =>
        car.push({ at: [p[0] + mid[0], p[1] + mid[1], p[2] + mid[2]], normal: n, ink: color, glyph }),
      );
    if (w === 0) {
      add([0.17, 0.075, 0.07], [0.03, 0.14, 0], ink, '=', 260); // boiler
      add([0.07, 0.13, 0.085], [-0.12, 0.19, 0], ink, 'H', 240); // cab
      add([0.03, 0.06, 0.03], [0.13, 0.27, 0], 'white', 'I', 60); // chimney
    } else {
      add([0.16, 0.08, 0.08], [0, 0.14, 0], ink, '=', 280);
      add([0.09, 0.05, 0.05], [0, 0.26, 0], pick(RAINBOW, w * 3), '&', 120); // cargo
    }
    for (const x of [-0.11, 0.11]) add([0.035, 0.035, 0.09], [x, 0.035, 0], 'white', 'o', 50);
    wagons.push(car);
  });
}
buildTrain();

const SLEIGH = [
  ['     o                Y     Y     Y ', "  __/#\\_    _ _ _  _/'  __/'  __/* ", ' (______)--- - - -/| |\\ /| |\\ /| |\\ '],
  ['     o                Y     Y     Y ', "  __/#\\_    _ _ _  _/'  __/'  __/* ", ' (______)--- - - - \\\\ // \\\\ // \\\\ //'],
];

// Every flake is a pure function of time.
const flakes = Array.from({ length: 260 }, () => ({
  x: rand(),
  y: rand(),
  near: rand() ** 1.6,
  sway: rand() * TAU,
}));

interface Rocket {
  x: number; // in cells
  y: number;
  start: number;
  inks: [Ink, Ink];
  shape: number;
  front: boolean;
}
interface Ring {
  y: number;
  power: number;
  ink: Ink;
  rise: number; // how fast it climbs the tree
}

const LEVELS = 10;
const FONT = '"JetBrains Mono", ui-monospace, Menlo, monospace';
const LIGHT: Vec = [-0.45, 0.55, 0.7];
const EYE = 7;
const NOTHING = -999;
const FRONT = 90;
const N = dots.length;

export interface Report {
  clock: number;
  letters: number;
  fps: number;
}

/** Where on the screen a gift was opened, and its colors. */
export interface Unwrapped {
  x: number;
  y: number;
  paper: string;
  ribbon: string;
}
const css = (ink: Ink) => `rgb(${INKS[ink].join(' ')})`;
const OPEN = 8; // seconds until a gift closes again

export class Night {
  clock = 0;
  playing = false;
  greeting = 'MERRY CHRISTMAS';
  guest = '';
  footer = 70; // pixels at the bottom kept free for the buttons
  onFrame: (report: Report) => void = () => {};

  private ctx: CanvasRenderingContext2D;
  private angle = 0.4;
  private spin = 0.4;
  private held = false;
  private tilt = 0.14;
  private wantedTilt = 0.14;
  private wind = 0;
  private gust = 0;
  private raf = 0;
  private last = 0;
  private fps = 30;
  private burstAt = -99;
  private figure = 3;
  private rockets: Rocket[] = [];
  private rings: Ring[] = [];
  private fired = 0;
  private opened: { gift: number; at: number; faced: boolean } | null = null;
  private pointed = -1;

  private glyphs: string[] = [];
  private index = new Map<string, number>();
  private words: number[] = [];
  private dotGlyph = new Int16Array(N);

  private cols = 0;
  private rows = 0;
  private cw = 8;
  private ch = 13;
  private scale = 1;
  private groundY = 0;
  private lens = 1;
  private dpr = 1;
  private depth = new Float32Array(0);
  private ink = new Uint8Array(0);
  private level = new Uint8Array(0);
  private glyph = new Uint8Array(0);
  private atlas = document.createElement('canvas');
  private bloom = document.createElement('canvas');
  private glows: HTMLCanvasElement[] = [];

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!;
  }

  resize(width: number, height: number) {
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.cw = Math.min(8.6, Math.max(5.6, width / 78));
    this.ch = this.cw * 1.65;
    this.cols = Math.ceil(width / this.cw);
    this.rows = Math.ceil(height / this.ch);
    this.canvas.width = Math.round(width * this.dpr);
    this.canvas.height = Math.round(height * this.dpr);
    this.bloom.width = Math.max(1, Math.round(width / 6));
    this.bloom.height = Math.max(1, Math.round(height / 6));

    const top = 3 * this.ch;
    const room = height - this.footer - this.greetingRows() * this.ch - 2 * this.ch - top;
    this.scale = Math.min(room / 3.75, width / 3.3);
    const spare = room - this.scale * 3.75;
    this.groundY = top + room - this.scale * 0.42 - spare * 0.4;

    const cells = this.cols * this.rows;
    this.depth = new Float32Array(cells);
    this.ink = new Uint8Array(cells);
    this.level = new Uint8Array(cells);
    this.glyph = new Uint8Array(cells);
    this.printAtlas();
    this.paint();
  }

  private big() {
    return this.cols > this.greeting.length * 6 + 6 && this.rows > 44;
  }
  private greetingRows() {
    return (this.big() ? 6 : 2) + (this.guest ? 2 : 0);
  }

  private greetingTop() {
    return Math.floor((this.rows * this.ch - this.footer) / this.ch) - this.greetingRows();
  }

  // Draw every letter once per ink and brightness, then only copy.
  printAtlas() {
    const ascii = Array.from({ length: 94 }, (_, i) => String.fromCharCode(33 + i)).join('');
    this.glyphs = [...new Set(ascii + '·' + WORDS + this.greeting + this.guest)];
    this.index = new Map(this.glyphs.map((g, i) => [g, i]));
    this.words = [...WORDS].map((c) => this.index.get(c)!);
    dots.forEach((d, i) => (this.dotGlyph[i] = d.glyph ? this.index.get(d.glyph)! : -1));

    const w = Math.ceil(this.cw * this.dpr);
    const h = Math.ceil(this.ch * this.dpr);
    this.atlas.width = w * this.glyphs.length;
    this.atlas.height = h * LEVELS * INK_NAMES.length;
    const pen = this.atlas.getContext('2d')!;
    pen.font = `500 ${this.cw * 1.55 * this.dpr}px ${FONT}`;
    pen.textAlign = 'center';
    this.glows = INK_NAMES.map((name, i) => {
      for (let l = 0; l < LEVELS; l++) {
        const light = 0.12 + 0.88 * (l / (LEVELS - 1));
        pen.fillStyle = `rgb(${INKS[name].map((c) => Math.round(c * light)).join(' ')})`;
        this.glyphs.forEach((g, x) => {
          // Clip, or the accent of an Á would end up in the row above.
          const y = (i * LEVELS + l) * h;
          pen.save();
          pen.beginPath();
          pen.rect(x * w, y, w, h);
          pen.clip();
          pen.fillText(g, (x + 0.5) * w, y + 0.88 * h);
          pen.restore();
        });
      }
      const glow = document.createElement('canvas');
      glow.width = glow.height = 64;
      const brush = glow.getContext('2d')!;
      const fade = brush.createRadialGradient(32, 32, 0, 32, 32, 32);
      const rgb = INKS[name].join(' ');
      fade.addColorStop(0, `rgb(${rgb} / 0.6)`);
      fade.addColorStop(0.35, `rgb(${rgb} / 0.16)`);
      fade.addColorStop(1, `rgb(${rgb} / 0)`);
      brush.fillStyle = fade;
      brush.fillRect(0, 0, 64, 64);
      return glow;
    });
  }

  // From the world to a pixel. The third number is the depth.
  project([x, y, z]: Vec, still = false): Vec {
    const a = still ? 0 : this.angle;
    const rx = x * Math.cos(a) + z * Math.sin(a);
    const rz = z * Math.cos(a) - x * Math.sin(a);
    const [c, s] = [Math.cos(this.tilt), Math.sin(this.tilt)];
    const tz = rz * c + y * s;
    const zoom = (this.scale * this.lens * EYE) / (EYE - tz);
    return [(this.cols * this.cw) / 2 + rx * zoom, this.groundY - (y * c - rz * s) * zoom, tz];
  }

  // The nearest character wins the cell.
  put(col: number, row: number, z: number, ink: number, light: number, glyph: number) {
    if (col < 0 || row < 0 || col >= this.cols || row >= this.rows) return;
    const cell = row * this.cols + col;
    if (z <= this.depth[cell]) return;
    this.depth[cell] = z;
    this.ink[cell] = ink;
    this.level[cell] = Math.round(clamp(light) * (LEVELS - 1));
    this.glyph[cell] = glyph;
  }

  type(col: number, row: number, z: number, ink: Ink, light: number, letter: string) {
    this.put(Math.floor(col), Math.floor(row), z, INK[ink], light, this.index.get(letter) ?? 0);
  }

  dab(at: Vec, ink: Ink, light: number, letter: string, still = false, nearer = 0) {
    const [px, py, z] = this.project(at, still);
    this.type(px / this.cw, py / this.ch, z + nearer, ink, light, letter);
  }

  // Three curtains of light: a bright hem, and rays that fade upwards.
  drawAurora() {
    const t = this.clock;
    const rise = ease(clamp((t - 1) / 5));
    if (!rise) return;
    const inks: Ink[] = ['mint', 'mint', 'mint', 'teal', 'teal', 'blue', 'violet', 'violet', 'pink'];
    for (let curtain = 0; curtain < 3; curtain++) {
      const tall = this.rows * (0.42 - curtain * 0.07);
      for (let col = 0; col < this.cols; col++) {
        const u = col / Math.max(110, this.cols) + curtain * 0.37;
        const hem =
          this.rows * (0.5 - curtain * 0.13) +
          this.rows * 0.075 * Math.sin(u * 5.2 + t * 0.23 + curtain * 2) +
          this.rows * 0.03 * Math.sin(u * 15 - t * 0.45);
        const fold = Math.sin(u * 21 + 2.4 * Math.sin(u * 6 + t * 0.35) + t * 0.5);
        const ray = 0.72 + 0.2 * fold + 0.14 * Math.sin(u * 160 + 5 * fold + t * 1.4);
        const drift = 0.5 + 0.5 * Math.sin(u * 5.3 - t * 0.31 + curtain * 1.9);
        const power = rise * ray * (0.35 + 0.65 * drift) * (1 - curtain * 0.22);
        for (let k = -2; k < tall; k++) {
          const light = power * (k < 0 ? 0.55 + k * 0.2 : Math.exp((-k / tall) * 2.1));
          if (light < 0.1) continue;
          const letter = light > 0.62 ? '|' : light > 0.42 ? '!' : light > 0.24 ? ':' : '.';
          const ink = inks[Math.max(0, Math.floor((k / tall) * 9))];
          this.type(col, hem - k, -60 - curtain, ink, light * 0.8, letter);
        }
      }
    }
  }

  drawStars() {
    const t = this.clock;
    for (let i = 0; i < this.cols * 1.1; i++) {
      const col = ((i * 0.618034) % 1) * this.cols;
      const row = ((i * 0.377123) % 1) * this.rows * 0.75;
      const light = 0.34 + 0.3 * Math.sin(t * (1 + (i % 5) * 0.4) + i * 2.4);
      this.type(col, row, -70, i % 11 ? 'night' : 'white', light, i % 9 ? '.' : '+');
    }
    // One shooting star every few seconds.
    const every = 3.7;
    const n = Math.floor(t / every);
    const age = (t - n * every) / 0.9;
    if (n > 0 && age < 1.5) {
      const luck = dice(n * 77);
      const [x, y, way] = [mix(0.1, 0.9, luck()), luck() * 0.22, luck() < 0.5 ? -1 : 1];
      for (let k = 0; k < 18; k++) {
        const s = age * 46 - k * 1.3;
        if (s < 0 || age * 46 > 60) continue;
        const letter = k === 0 ? '*' : k < 6 ? '-' : '.';
        this.type(x * this.cols + way * s, y * this.rows + s * 0.24, -55, 'white', 1 - k / 18, letter);
      }
    }
  }

  private moon() {
    const r = Math.min(6, Math.max(3.2, this.rows * 0.085));
    const wide = this.cols > 110;
    return { col: this.cols * (wide ? 0.79 : 0.83), row: this.rows * (wide ? 0.2 : 0.21), r };
  }

  drawMoon() {
    const { col, row, r } = this.moon();
    const up = ease(clamp(this.clock / 3));
    const ratio = this.ch / this.cw;
    for (let y = -r; y <= r; y++) {
      for (let x = -r * ratio; x <= r * ratio; x++) {
        const [u, v] = [x / (r * ratio), y / r];
        if (u * u + v * v > 1) continue;
        let light = 0.92 - 0.3 * clamp(u * 0.6 + v * 0.5);
        for (const [cu, cv, cr] of [[-0.3, -0.25, 0.26], [0.32, 0.1, 0.2], [-0.1, 0.45, 0.22]]) {
          if (Math.hypot(u - cu, v - cv) < cr) light -= 0.26;
        }
        this.type(col + x, row + y, -50, 'white', light * up, light > 0.7 ? '#' : '%');
      }
    }
  }

  drawSleigh() {
    const every = 26;
    const t = this.clock - DONE - 1.5;
    if (t < 0) return;
    const trip = (t % every) / 11;
    if (trip > 1) return;
    const { row } = this.moon();
    const sprite = SLEIGH[Math.floor(this.clock * 5) % 2];
    const width = sprite[0].length;
    const left = mix(-width - 26, this.cols + 4, trip);
    const top = row - 1 + 2.4 * Math.sin(trip * 7) + 4 * (0.6 - trip);
    sprite.forEach((line, y) =>
      [...line].forEach((letter, x) => {
        if (letter === ' ') return;
        const ink: Ink = 'o#*'.includes(letter) ? 'red' : x < 9 ? 'gold' : letter === '-' ? 'gold' : 'white';
        this.type(left + x, top + y, -20, ink, 1, letter);
      }),
    );
    for (let i = 0; i < 46; i++) {
      const age = (i * 0.137 + this.clock * 0.9) % 1;
      const x = left - age * 24 - (i % 3);
      const y = top + 2 + age * 5 * (0.4 + (i % 7) / 9) + 0.6 * Math.sin(i * 3);
      this.type(x, y, -21, i % 4 ? 'gold' : 'pink', (1 - age) * 0.95, age < 0.35 ? '*' : age < 0.7 ? '+' : '.');
    }
  }

  // Far hills with a small village.
  drawHills(horizon: number) {
    const up = ease(clamp((this.clock - 0.5) / 2.5));
    for (let col = 0; col < this.cols; col++) {
      const u = col - this.cols / 2;
      const far = 5.2 + 2.4 * Math.sin(u * 0.05 + 1) + 1.3 * Math.sin(u * 0.13);
      const near = 2.4 + 1.5 * Math.sin(u * 0.08 + 4) + ((col * 7) % 5 === 0 ? 1.4 : 0);
      for (let k = 0; k < far * up; k++) {
        const crest = k > far * up - 1;
        this.type(col, horizon - k, -30, 'night', crest ? 0.5 : 0.14, crest ? '^' : '.');
      }
      for (let k = 0; k < near * up; k++) {
        this.type(col, horizon - k, -29, 'needle', k > near * up - 1 ? 0.24 : 0.1, '^');
      }
    }
    const luck = dice(7);
    for (let x = 0; x < this.cols; x += 3 + luck() * 6) {
      const u = x - this.cols / 2;
      const foot = horizon - Math.max(0, 1.2 + 1.5 * Math.sin(u * 0.08 + 4)) * luck();
      const size = Math.round((2 + luck() * 3.4) * up);
      const light = 0.2 + 0.22 * luck();
      for (let k = 0; k < size; k++) {
        const half = Math.floor((size - k) * 0.75);
        for (let d = -half; d <= half; d++) {
          const letter = d === 0 && half === 0 ? 'A' : d === -half ? '/' : d === half ? '\\' : '^';
          const snow = k === size - 1 || luck() < 0.08;
          this.type(x + d, foot - k, -28, snow ? 'white' : 'needle', light, letter);
        }
      }
      // A cottage here and there: two lit windows under a white roof.
      if (luck() > 0.8 && Math.abs(u) > 30 && this.clock > 3) {
        const glow = 0.8 + 0.2 * Math.sin(this.clock * 3 + x);
        [...'_/^^\\_'].forEach((l, i) => this.type(x + i, horizon - 2, -27, 'white', 0.6, l));
        [...'|##|'].forEach((l, i) => this.type(x + 1 + i, horizon - 1, -27, l === '#' ? 'gold' : 'bark', glow, l));
        [...'|##|'].forEach((l, i) => this.type(x + 1 + i, horizon, -27, 'bark', 0.6, l));
      }
    }
  }

  drawSnow() {
    const t = this.clock;
    for (const f of flakes) {
      const speed = mix(0.035, 0.12, f.near);
      const fall = (f.y + t * speed) % 1;
      const blow = this.wind * mix(0.3, 1, f.near);
      const x = (((f.x + 0.012 * Math.sin(t * 0.9 + f.sway) + blow) % 1) + 1) % 1;
      const letter = f.near > 0.6 ? '*' : f.near > 0.25 ? '+' : '.';
      const z = f.near > 0.45 ? 40 : -10;
      this.type(x * this.cols, fall * this.rows, z, 'white', mix(0.3, 0.95, f.near), letter);
    }
  }

  // How far a dot is from home: 0 on the tree, 1 in the galaxy.
  private away(dot: Dot) {
    const wait = dot.born - this.clock;
    const first = wait <= 0 ? 0 : wait >= FLIGHT ? 1 : ease(wait / FLIGHT);
    const age = this.clock - this.burstAt;
    if (age > SHOW) return first;
    const out = 1 - (1 - clamp(age / 0.9)) ** 3;
    const back = ease(clamp((age - 3.6 - dot.at[1] * 0.6) / FLIGHT));
    return Math.max(first, out * (1 - back));
  }

  drawDots() {
    const { clock, rings, words } = this;
    const [cos, sin] = [Math.cos(this.angle), Math.sin(this.angle)];
    const [ct, st] = [Math.cos(this.tilt), Math.sin(this.tilt)];
    const size = this.scale * this.lens * EYE;
    const middle = (this.cols * this.cw) / 2;
    const mode = this.lightMode();
    const figure = clock - this.burstAt < SHOW ? FIGURES[this.figure] : 'galaxy';
    const sway = (figure === 'year' ? 0.16 : 0.45) * Math.sin((clock - this.burstAt - 1.6) * 1.1);
    const [swayCos, swaySin] = [Math.cos(sway), Math.sin(sway)];
    const hops = gifts.map((_, g) => this.hop(g));
    const lifted = this.lifted();

    for (let i = 0; i < N; i++) {
      const dot = dots[i];
      const away = this.away(dot);
      if (away === 1 && i % 5 && figure === 'galaxy') continue; // keep the galaxy airy
      let [x, y0, z] = dot.at;
      if (dot.gift >= 0) {
        y0 += hops[dot.gift];
        if (dot.lid && lifted && this.opened!.gift === dot.gift) {
          // The lid jumps up, moves aside, and tips over.
          const { angle } = gifts[dot.gift];
          y0 += lifted * (0.08 + 0.13 * dot.lid);
          x += lifted * 0.2 * Math.sin(angle);
          z -= lifted * 0.2 * Math.cos(angle);
        }
      }
      let rx = dot.still ? x : x * cos + z * sin;
      let rz = dot.still ? z : z * cos - x * sin;
      let y = y0;
      if (away > 0) {
        let [gx, gy, gz] = [0, 0, 0];
        if (figure === 'galaxy') {
          const [r, a, h] = dot.spot;
          const turn = a + clock * 0.5;
          [gx, gz] = [r * Math.cos(turn), r * Math.sin(turn)];
          gy = 1.6 + h - 0.42 * gz + 0.25 * gx;
        } else {
          const [fx, fy, fz] = dot.figures[this.figure];
          [gx, gy, gz] = [fx * swayCos + fz * swaySin, fy, fz * swayCos - fx * swaySin];
        }
        const swirl = away * (1 - away) * 3.4;
        const [bx, bz] = [mix(rx, gx, away), mix(rz, gz, away)];
        rx = bx * Math.cos(swirl) + bz * Math.sin(swirl);
        rz = bz * Math.cos(swirl) - bx * Math.sin(swirl);
        y = mix(y0, gy, away);
      }

      const tz = rz * ct + y * st;
      const zoom = size / (EYE - tz);
      const col = Math.floor((middle + rx * zoom) / this.cw);
      const row = Math.floor((this.groundY - (y * ct - rz * st) * zoom) / this.ch);

      let ink = INK[dot.ink];
      let light: number;
      if (away > 0.35 && figure !== 'galaxy') {
        const wave = Math.sin(clock * 4 - y * 5 + rx * 2);
        light = 0.72 + 0.28 * wave;
        if (figure === 'heart') ink = wave > 0.55 ? INK.pink : INK.red;
        else if (figure === 'snowflake') ink = wave > 0.2 ? INK.white : INK.teal;
        else {
          const digit = Math.floor((dot.figures[2][0] / YEAR_PIXEL + 12.8) / 6.8);
          ink = wave > 0.8 ? INK.white : INK[pick(['gold', 'red', 'mint', 'blue'] as const, digit)];
        }
      } else if (away > 0.35) {
        const r = dot.spot[0];
        ink = r < 0.55 ? INK.gold : r < 1.1 ? INK.pink : r < 2 ? INK.violet : r < 2.8 ? INK.blue : INK.teal;
        light = mix(0.95, 0.4, r / 3.4);
      } else {
        const [nx, ny, nz] = dot.normal;
        const lx = dot.still ? nx : nx * cos + nz * sin;
        const lz = dot.still ? nz : nz * cos - nx * sin;
        const facing = lx * LIGHT[0] + ny * LIGHT[1] + lz * LIGHT[2];
        light = dot.shade * (0.42 + 0.7 * clamp(facing));
        const landed = clock - dot.born;
        if (landed < 0.16 && dot.glyph !== '.' && dot.glyph !== ':') {
          ink = INK.gold; // sparks where it grows
          light = 1;
        } else if (dot.ink === 'needle') {
          for (const ring of rings) {
            const near = Math.abs(y - ring.y);
            if (near < 0.17 && ring.power > 0.25) {
              ink = INK[ring.ink];
              light = Math.max(light, ring.power * (1 - near * 3));
            }
          }
        } else if (dot.glyph === '~' && mode === 'rainbow') {
          ink = INK[pick(RAINBOW, y * 5 + 70 - ((clock * 2.2) % 70))];
        }
      }
      const letter = this.dotGlyph[i];
      const glyph = letter >= 0 && away < 0.9 ? letter : words[(col + row * 9) % words.length] ?? 0;
      this.put(col, row, tz, ink, light, glyph);
    }
  }

  // Gifts hop now and then, and when somebody points at them.
  private hop(g: number) {
    if (this.clock < DONE || this.opened?.gift === g) return 0;
    if (this.pointed === g) return 0.09 * Math.abs(Math.sin(this.clock * 7));
    const turn = Math.floor(this.clock / 1.3);
    const t = (this.clock / 1.3 - turn) * 2.2;
    return (turn * 3) % gifts.length === g && t < 1 ? 0.1 * Math.sin(t * Math.PI) : 0;
  }

  // How far the open lid is up: 0 to 1, with a little too much at first.
  private lifted() {
    if (!this.opened) return 0;
    if (!this.playing) return 1;
    const t = this.clock - this.opened.at;
    const up = clamp(t / 0.5);
    return (ease(up) + 0.3 * Math.sin(up * Math.PI)) * (1 - ease(clamp((t - OPEN) / 0.5)));
  }

  private giftTop(g: number): Vec {
    const { angle, far, size } = gifts[g];
    return [Math.cos(angle) * far, size, Math.sin(angle) * far];
  }

  // A fountain of letters out of the open gift.
  drawSurprise() {
    if (!this.opened) return;
    const t = this.clock - this.opened.at;
    const [x, y, z] = this.giftTop(this.opened.gift);
    for (let i = 0; i < 90; i++) {
      const age = t - 0.2 - i * 0.022;
      if (age < 0 || age > 1.7) continue;
      const a = i * GOLDEN;
      const wide = (0.25 + 0.45 * ((i * 0.618) % 1)) * age;
      const at: Vec = [x + Math.cos(a) * wide, y + (2 + (i % 5) * 0.16) * age - 1.5 * age * age, z + Math.sin(a) * wide];
      this.dab(at, pick(RAINBOW, i), 1.3 - age / 1.6, pick([...'*+o*~'], i), false, 0.6);
    }
  }

  drawTrain() {
    const t = this.clock - when('wrapGifts').to;
    if (t < 0) return;
    const grown = ease(clamp(t / 1.6));
    for (let i = 0; i < 260 * grown; i++) {
      const a = (i / 260) * TAU;
      this.dab([TRACK * Math.cos(a), 0.01, TRACK * Math.sin(a)], 'bark', 0.5, '=', false, 0.01);
    }
    const roll = t * 0.55 + this.angle;
    wagons.forEach((car, w) => {
      if (t < 1 + w * 0.3) return;
      const a = -roll + w * 0.27;
      // Forward is the direction of travel, side points away from the tree.
      const [fx, fz] = [Math.sin(a), -Math.cos(a)];
      const [sx, sz] = [Math.cos(a), Math.sin(a)];
      for (const { at, normal, ink, glyph } of car) {
        const nx = normal[0] * fx + normal[2] * sx;
        const nz = normal[0] * fz + normal[2] * sz;
        const facing = nx * LIGHT[0] + normal[1] * LIGHT[1] + nz * LIGHT[2];
        const x = sx * TRACK + at[0] * fx + at[2] * sx;
        const z = sz * TRACK + at[0] * fz + at[2] * sz;
        this.dab([x, at[1], z], ink, 0.5 + 0.6 * clamp(facing), glyph, true, 0.03);
      }
      if (w) return;
      for (let i = 0; i < 26; i++) {
        const age = (i / 26 + this.clock * 0.55) % 1;
        const b = a + age * 0.62;
        const puff = 0.12 * age * Math.sin(i * 2.4);
        const at: Vec = [Math.cos(b) * TRACK + puff, 0.36 + age * 0.55, Math.sin(b) * TRACK + puff];
        this.dab(at, 'white', 0.6 * (1 - age), age < 0.4 ? 'o' : '·', true);
      }
    });
  }

  // Two comets circle the tree. The first one hangs the garland.
  private comet(which: number, t: number): Vec {
    const { from, to } = when('hangGarland');
    if (t < to) return onGarland(clamp((t - from) / (to - from)), 0.12);
    const s = 0.5 - 0.5 * Math.cos((t - to) * 0.5 + which * Math.PI + Math.PI);
    const a = TURNS * TAU + (t - to) * 2.3 + which * Math.PI;
    const r = rimRadius(1 - s) + 0.28;
    return [r * Math.cos(a), rimHeight(1 - s) + 0.1, r * Math.sin(a)];
  }

  drawComets() {
    const { from, to } = when('hangGarland');
    for (let which = 0; which < 2; which++) {
      if (this.clock < (which ? to : from)) continue;
      for (let k = 0; k < 34; k++) {
        const t = this.clock - k * 0.022;
        if (t < (which ? to : from)) break;
        const at = this.comet(which, t);
        at[1] -= k * k * 0.00016;
        const letter = k < 3 ? '*' : k < 14 ? '+' : '.';
        this.dab(at, which ? 'pink' : 'gold', 1 - k / 36, letter, false, 0.04);
      }
    }
  }

  launch(px: number, py: number) {
    const luck = Math.random;
    const first = pick(RAINBOW, luck() * 7);
    const [x, y] = [px / this.cw, py / this.ch];
    const reach = Math.abs(px - (this.cols * this.cw) / 2) / this.scale;
    const front = reach < 1.2 && py > this.groundY - this.scale * 3.1;
    const inks: [Ink, Ink] = [first, pick(['white', 'gold', 'pink', 'teal'] as const, luck() * 4)];
    this.rockets.push({ x, y, start: this.clock, inks, shape: Math.floor(luck() * 3), front });
    if (this.rockets.length > 9) this.rockets.shift();
  }

  // The show starts when the star is lit, and one rocket goes up now and then.
  private directShow() {
    const show = [0.4, 1, 1.5, 2.3, 2.7, 3.3];
    const t = this.clock - STAR_LIT;
    const due = show.filter((s) => s < t).length + Math.max(0, Math.floor((t - 6) / 7));
    if (due > this.fired) {
      this.fired = due;
      const side = due % 2 ? mix(0.08, 0.3, Math.random()) : mix(0.7, 0.92, Math.random());
      this.launch(side * this.cols * this.cw, mix(0.12, 0.38, Math.random()) * this.rows * this.ch);
    }
  }

  drawFireworks() {
    const climb = 0.55;
    const ratio = this.ch / this.cw;
    this.rockets = this.rockets.filter((r) => this.clock - r.start < 3.6);
    for (const { x, y, start, inks, shape, front } of this.rockets) {
      const z = front ? FRONT - 5 : -25;
      const age = this.clock - start;
      if (age < climb) {
        const from = this.groundY / this.ch;
        for (let k = 0; k < 9; k++) {
          const s = 1 - (1 - clamp(age / climb - k * 0.03)) ** 2;
          this.type(x + Math.sin(s * 9) * 0.4, mix(from, y, s), z, 'gold', 1 - k / 9, k ? '|' : '^');
        }
        continue;
      }
      const reach = Math.min(17, this.rows * 0.24);
      const count = 84;
      for (let i = 0; i < count; i++) {
        // A ball, a ring, or a five pointed star.
        const a = i * GOLDEN;
        let r = shape === 1 ? (i % 4 ? 1 : 0.45) : Math.sqrt((i + 0.5) / count);
        if (shape === 2) r = i % 3 ? 0.55 + 0.45 * Math.abs(Math.cos(a * 2.5)) ** 3 : 0.3;
        for (let k = 0; k < 4; k++) {
          const t = age - climb - k * 0.07;
          if (t < 0) break;
          const far = reach * r * (1 - Math.exp(-2.6 * t));
          const light = clamp(1.25 - t / 2.4) * (1 - k * 0.24) * (0.8 + 0.2 * Math.sin(t * 24 + i));
          if (light < 0.08) continue;
          const col = x + Math.cos(a) * far * ratio;
          const row = y + Math.sin(a) * far + 1.7 * t * t;
          const letter = k === 0 ? (t < 0.6 ? '@' : t < 1.4 ? '*' : '+') : '.';
          this.type(col, row, z, inks[r > 0.7 ? 0 : 1], light, letter);
        }
      }
    }
  }

  writeGreeting() {
    const { from, to } = when('writeGreeting');
    const typed = this.greeting.length * clamp((this.clock - from) / (to - from));
    if (!typed) return;
    const bottom = Math.floor((this.rows * this.ch - this.footer) / this.ch) - 1;
    const inks: Ink[] = ['red', 'gold', 'needle', 'white'];
    const shine = (x: number) => 0.8 + 0.2 * Math.sin(this.clock * 2.4 - x * 0.12);
    const line = (text: string, row: number, step: number, ink?: Ink) => {
      const left = Math.floor((this.cols - (text.length * step - (step - 1))) / 2);
      [...text].forEach((letter, i) => {
        const x = left + i * step;
        if (letter !== ' ') this.type(x, row, FRONT, ink ?? inks[i % 4], shine(x), letter);
      });
    };

    const last = this.guest ? bottom - 2 : bottom;
    if (this.big()) {
      const left = Math.floor((this.cols - this.greeting.length * 6 + 1) / 2);
      [...this.greeting].forEach((letter, i) => {
        if (i >= typed || !ALPHABET[letter]) return;
        const fresh = typed - i < 1;
        ALPHABET[letter].forEach((bits, y) => {
          for (let x = 0; x < 5; x++) {
            if (!((bits >> (4 - x)) & 1)) continue;
            const col = left + i * 6 + x;
            const ink = fresh ? 'gold' : y === 0 ? 'white' : inks[i % 4]; // snow on top
            this.type(col, last - 4 + y, FRONT, ink, fresh ? 1 : shine(col), letter);
          }
        });
      });
    } else {
      line(this.greeting.slice(0, Math.floor(typed)).padEnd(this.greeting.length), last, 2);
    }
    if (this.guest && this.clock > to) line(this.guest, bottom, 2, 'gold');
  }

  private lightMode() {
    if (this.clock < DONE) return 'twinkle';
    return pick(['twinkle', 'chase', 'rainbow', 'breathe'] as const, (this.clock - DONE) / 7);
  }

  // A ring of light at a height of the tree. The music box calls this for every note.
  strike(up: number, ink: Ink = pick(RAINBOW, up * 7)) {
    this.rings.push({ y: mix(0.5, 2.4, up), power: 1, ink, rise: 0 });
    if (this.rings.length > 5) this.rings.shift();
  }

  drawLight() {
    const { ctx, clock } = this;
    const mode = this.lightMode();
    const shine = (px: number, py: number, ink: Ink, size: number, alpha: number) => {
      if (alpha <= 0.02) return;
      ctx.globalAlpha = Math.min(1, alpha);
      ctx.drawImage(this.glows[INK[ink]], px - size / 2, py - size / 2, size, size);
    };
    ctx.globalCompositeOperation = 'lighter';

    const moon = this.moon();
    shine(moon.col * this.cw, moon.row * this.ch, 'blue', moon.r * this.ch * 7, 0.35 * clamp(clock / 3));

    const calm = clock - this.burstAt > SHOW - 0.9 ? 1 : 0;
    bulbs.forEach((bulb, i) => {
      if (clock < bulb.born || !calm) return;
      const [px, py, z] = this.project(bulb.at);
      if (z < bulb.at[1] * 0.1) return; // behind the tree
      let ink = bulb.ink;
      let power = 0.55 + 0.45 * Math.sin(clock * 2.6 + bulb.phase);
      if (mode === 'chase') power = clamp(1.4 - (((i - clock * 16) % 9) + 9) % 9 * 0.3);
      if (mode === 'breathe') power = 0.55 + 0.45 * Math.sin(clock * 1.8 - bulb.up * 5);
      if (mode === 'rainbow') {
        ink = pick(RAINBOW, bulb.up * 9 + 70 - ((clock * 2.2) % 70));
        power = 0.85;
      }
      for (const ring of this.rings) {
        if (Math.abs(bulb.at[1] - ring.y) < 0.25) power = Math.max(power, ring.power * 1.2);
      }
      shine(px, py, ink, this.cw * 7.5, power);
    });

    // The star, its slow rays, and a flash when it is lit.
    const lit = clamp((clock - STAR_LIT) / 0.6) * calm;
    if (lit) {
      const [px, py] = this.project(STAR_AT, true);
      const breath = 0.85 + 0.15 * Math.sin(clock * 1.6);
      const flash = Math.exp(-Math.max(0, clock - STAR_LIT) * 1.3);
      const reach = this.scale * (1.7 + flash * 2);
      shine(px, py, 'gold', reach, lit * breath);
      const fan = ctx.createRadialGradient(px, py, 0, px, py, reach);
      fan.addColorStop(0, 'rgb(255 214 120 / 0.3)');
      fan.addColorStop(1, 'rgb(255 214 120 / 0)');
      ctx.fillStyle = fan;
      ctx.globalAlpha = lit * breath * 0.6;
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * TAU + clock * 0.12;
        const half = 0.022 + 0.012 * Math.sin(clock + i * 2);
        const far = reach * (0.75 + 0.25 * Math.sin(clock * 0.8 + i * 1.7));
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(a - half) * far, py + Math.sin(a - half) * far);
        ctx.lineTo(px + Math.cos(a + half) * far, py + Math.sin(a + half) * far);
        ctx.fill();
      }
    }
    if (this.opened && calm) {
      // Light falls out of the open gift.
      const { gift } = this.opened;
      const [px, py] = this.project(this.giftTop(gift));
      const beam = clamp(this.lifted());
      const far = this.scale * 1.5;
      const fan = ctx.createRadialGradient(px, py, 0, px, py, far);
      fan.addColorStop(0, 'rgb(255 226 150 / 0.55)');
      fan.addColorStop(1, 'rgb(255 214 120 / 0)');
      ctx.fillStyle = fan;
      for (let i = -3; i <= 3; i++) {
        const a = -Math.PI / 2 + i * 0.17 + 0.05 * Math.sin(clock * 1.3 + i);
        ctx.globalAlpha = beam * (0.5 + 0.2 * Math.sin(clock * 2.2 + i * 2));
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(a - 0.05) * far, py + Math.sin(a - 0.05) * far);
        ctx.lineTo(px + Math.cos(a + 0.05) * far, py + Math.sin(a + 0.05) * far);
        ctx.fill();
      }
      shine(px, py, 'gold', this.scale * 0.9, beam);
    }
    if (this.pointed >= 0 && calm) {
      const [px, py] = this.project(this.giftTop(this.pointed));
      shine(px, py + this.scale * 0.12, gifts[this.pointed].paper, this.scale * 0.9, 0.8);
    }
    if (clock > when('hangGarland').from && calm) {
      const [px, py] = this.project(this.comet(0, clock));
      shine(px, py, 'gold', this.cw * 10, 0.8);
    }
    for (const r of this.rockets) {
      const age = clock - r.start - 0.55;
      if (age > 0) shine(r.x * this.cw, r.y * this.ch, r.inks[0], this.ch * 34, Math.exp(-age * 2.4) * 0.6);
    }
    if (clock < 6 || !calm) {
      const fade = calm ? 1 - clamp((clock - 2.4) / 3) : 1 - clamp((clock - this.burstAt - 3.6) / 2);
      const ink = calm ? 'violet' : (['red', 'teal', 'gold', 'violet'] as const)[this.figure];
      const height = this.groundY - this.scale * 1.6 * this.lens;
      shine((this.cols * this.cw) / 2, height, ink, this.scale * 4, fade * 0.6);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  // The lake: every free cell below the shore shows the cell above it.
  drawIce(shore: (col: number) => number) {
    for (let col = 0; col < this.cols; col++) {
      const edge = shore(col);
      for (let row = edge; row < this.rows; row++) {
        const cell = row * this.cols + col;
        const down = row - edge;
        const ripple = Math.round(Math.sin(row * 1.7 + this.clock * 1.6) * (0.4 + down * 0.07));
        const [fromRow, fromCol] = [edge - 1 - Math.floor(down * 1.5), col + ripple];
        if (fromRow < 0 || fromCol < 0 || fromCol >= this.cols) continue;
        const from = fromRow * this.cols + fromCol;
        if (this.depth[cell] > -15 || this.depth[from] === NOTHING) continue;
        this.depth[cell] = -15;
        this.ink[cell] = this.ink[from];
        this.glyph[cell] = this.glyph[from];
        const fade = clamp((this.greetingTop() - 1 - row) / 3);
        this.level[cell] = Math.floor(this.level[from] * 0.62 * fade);
      }
    }
  }

  paint() {
    if (!this.cols) return;
    this.depth.fill(NOTHING);
    this.lens = mix(0.62, 1, ease(clamp(this.clock / 7)));

    const horizon = Math.floor(this.project([0, 0, 0], true)[1] / this.ch);
    const front = Math.floor(this.project([0, 0, ISLAND], true)[1] / this.ch) + 1;
    const half = (this.project([ISLAND, 0, 0], true)[0] - (this.cols * this.cw) / 2) / this.cw;
    const shore = (col: number) => {
      const u = (col - this.cols / 2) / half;
      return Math.abs(u) < 1 ? Math.round(mix(horizon, front, Math.sqrt(1 - u * u))) : horizon + 1;
    };

    this.drawStars();
    this.drawAurora();
    this.drawMoon();
    this.drawSleigh();
    this.drawHills(horizon);
    this.drawDots();
    this.drawTrain();
    this.drawSurprise();
    this.drawComets();
    this.drawFireworks();
    this.drawIce(shore);
    this.drawSnow();
    this.writeGreeting();

    const letters = this.copyCells();
    this.drawLight();
    this.drawBloom();
    this.onFrame({ clock: this.clock, letters, fps: this.fps });
  }

  private copyCells() {
    const { ctx, cw, ch, dpr } = this;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    const w = Math.ceil(cw * dpr);
    const h = Math.ceil(ch * dpr);
    let letters = 0;
    for (let cell = 0; cell < this.depth.length; cell++) {
      if (this.depth[cell] === NOTHING || !this.level[cell]) continue;
      letters++;
      const sx = this.glyph[cell] * w;
      const sy = (this.ink[cell] * LEVELS + this.level[cell]) * h;
      const dx = Math.round((cell % this.cols) * cw * dpr);
      const dy = Math.round(Math.floor(cell / this.cols) * ch * dpr);
      ctx.drawImage(this.atlas, sx, sy, w, h, dx, dy, w, h);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return letters;
  }

  // Shrink the picture and lay it over itself: a cheap, soft glow.
  private drawBloom() {
    const { ctx, bloom, canvas } = this;
    const small = bloom.getContext('2d')!;
    small.globalCompositeOperation = 'copy';
    small.drawImage(canvas, 0, 0, bloom.width, bloom.height);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.55;
    ctx.drawImage(bloom, 0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  private tick = (now: number) => {
    this.raf = requestAnimationFrame(this.tick);
    const gap = now - this.last;
    if (gap < 31) return; // about 30 frames per second is plenty
    this.last = now;
    const dt = Math.min(0.1, gap / 1000);
    this.fps = mix(this.fps, 1000 / gap, 0.08);
    const before = this.clock;
    this.clock += dt;
    if (before < STAR_LIT && this.clock >= STAR_LIT) this.rings.push({ y: 2.6, power: 1, ink: 'gold', rise: -2 });
    for (const ring of this.rings) {
      ring.power -= dt * 0.9;
      ring.y += dt * ring.rise;
    }
    this.rings = this.rings.filter((r) => r.power > 0);
    this.directShow();
    if (this.opened && this.clock - this.opened.at > OPEN + 0.5) this.opened = null;
    if (this.opened?.faced && !this.held) {
      // Bring the open gift to the front and keep it there.
      const off = gifts[this.opened.gift].angle - Math.PI / 2 - this.angle;
      this.angle += (off - Math.round(off / TAU) * TAU) * Math.min(1, dt * 3.5);
      this.spin = 0;
    } else if (!this.held) {
      this.angle += this.spin * dt;
      this.spin = mix(this.spin, 0.4, dt * 1.2);
    }
    this.tilt = mix(this.tilt, this.wantedTilt, dt * 2.5);
    this.gust = mix(this.gust, 0.006, dt * 0.8);
    this.wind += this.gust * dt;
    this.paint();
  };

  play() {
    if (this.playing) return;
    this.playing = true;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  pause() {
    this.playing = false;
    cancelAnimationFrame(this.raf);
  }

  seek(clock: number) {
    this.clock = clock;
    this.burstAt = -99;
    this.rockets = [];
    this.rings = [];
    this.fired = clock < STAR_LIT ? 0 : 6;
    this.figure = 3;
    this.opened = null;
    this.paint();
  }

  // Turn the tree into the next figure. It comes back by itself.
  transform() {
    if (this.clock < DONE) this.seek(DONE);
    if (this.clock - this.burstAt < SHOW - 0.6) return;
    this.burstAt = this.clock;
    this.opened = null;
    this.figure = (this.figure + 1) % FIGURES.length;
  }

  // The nearest gift under the pointer, or -1.
  private giftAt(px: number, py: number) {
    if (this.clock < when('wrapGifts').to || this.clock - this.burstAt < SHOW) return -1;
    let [found, nearest] = [-1, -0.35]; // gifts behind the tree do not count
    gifts.forEach(({ size }, g) => {
      const [x, y, z] = this.project(this.giftTop(g));
      const half = (size * this.scale) / 2;
      const inside = Math.abs(px - x) < half * 1.25 + 8 && py > y - 0.12 * this.scale - 8 && py < y + half * 2.2 + 8;
      if (inside && z > nearest) [found, nearest] = [g, z];
    });
    return found;
  }

  point(px: number, py: number) {
    const found = this.giftAt(px, py);
    if (found === this.pointed) return found >= 0;
    this.pointed = found;
    if (!this.playing) this.paint();
    return found >= 0;
  }

  // Open the gift at this place, if there is one.
  openAt(px: number, py: number): Unwrapped | null {
    const found = this.giftAt(px, py);
    return found < 0 ? null : this.open(found);
  }

  // Open one of the gifts in front.
  openAny(): Unwrapped {
    if (this.clock < DONE) this.seek(DONE);
    this.burstAt = Math.min(this.burstAt, this.clock - 3.6); // call the letters home
    const near = gifts
      .map(({ angle }, g) => ({ g, front: Math.sin(angle - this.angle) }))
      .filter(({ g }) => g !== this.opened?.gift)
      .sort((a, b) => b.front - a.front);
    return this.open(near[Math.floor(Math.random() * 3)].g);
  }

  private open(gift: number): Unwrapped {
    const { paper, ribbon } = gifts[gift];
    const [x, y] = this.project(this.giftTop(gift));
    this.opened = { gift, at: this.clock, faced: true };
    this.pointed = -1;
    this.rings.push({ y: 0.4, power: 1.7, ink: ribbon, rise: 1.7 });
    if (!this.playing) this.paint();
    return { x, y, paper: css(paper), ribbon: css(ribbon) };
  }

  closeGift() {
    if (!this.opened) return;
    if (this.playing) this.opened.at = Math.min(this.opened.at, this.clock - OPEN);
    else {
      this.opened = null;
      this.paint();
    }
  }

  hold(held: boolean) {
    this.held = held;
  }

  turnBy(pixels: number, seconds = 0.03) {
    const by = pixels / (this.scale * 1.1);
    this.angle += by;
    if (this.opened) this.opened.faced = false;
    this.spin = Math.max(-6, Math.min(6, by / Math.max(0.016, seconds)));
    if (!this.playing) this.paint();
  }

  // The hand looks around and stirs the snow.
  hover(height: number, speed: number) {
    this.wantedTilt = mix(0.27, 0.07, clamp(height));
    this.gust = Math.max(-0.3, Math.min(0.3, this.gust + speed));
  }
}
