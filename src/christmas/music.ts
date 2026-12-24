// A small music box that plays "O Tannenbaum", a traditional German tune.

const BEAT = 60 / 92;
type Note = [name: string, beats: number];

const VERSE: Note[] = [
  ['C4', 1],
  ['F4', 0.75], ['F4', 0.25], ['F4', 1], ['G4', 1],
  ['A4', 0.75], ['A4', 0.25], ['A4', 1.5], ['A4', 0.5],
  ['G4', 0.5], ['A4', 0.5], ['Bb4', 1], ['E4', 1],
  ['G4', 1], ['F4', 1],
];
const BRIDGE: Note[] = [
  ['', 0.5], ['C5', 0.5],
  ['C5', 0.5], ['A4', 0.5], ['D5', 1.5], ['C5', 0.5],
  ['C5', 0.5], ['Bb4', 0.5], ['Bb4', 1.5], ['Bb4', 0.5],
  ['Bb4', 0.5], ['G4', 0.5], ['C5', 1.5], ['Bb4', 0.5],
  ['Bb4', 0.5], ['A4', 0.5], ['A4', 1],
];
const MELODY: Note[] = [...VERSE, ...VERSE, ...BRIDGE, ...VERSE, ['', 3]];

// One chord per bar, starting after the first upbeat.
const F = ['F2', 'A3', 'C4'];
const C7 = ['C3', 'G3', 'Bb3'];
const CHORDS = [F, F, C7, F, F, F, C7, F, F, C7, C7, F, F, F, C7, F];

const STEPS: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const midi = (name: string) =>
  STEPS[name[0]] + (name.includes('b') ? -1 : 0) + 12 * (Number(name.slice(-1)) + 1);

export class MusicBox {
  onNote: (height: number) => void = () => {};
  private audio?: AudioContext;
  private out?: GainNode;
  private timer = 0;
  private next = 0;
  private at = 0;

  async start() {
    const audio = (this.audio ??= new AudioContext());
    await audio.resume();
    // Each start gets its own output, so notes planned earlier stay silent.
    const out = (this.out = audio.createGain());
    const echo = audio.createDelay(1);
    const feedback = audio.createGain();
    out.gain.value = 0.5;
    echo.delayTime.value = 0.27;
    feedback.gain.value = 0.3;
    out.connect(audio.destination);
    out.connect(echo).connect(feedback).connect(echo);
    feedback.connect(audio.destination);
    this.next = 0;
    this.at = audio.currentTime + 0.15;
    window.clearInterval(this.timer);
    this.timer = window.setInterval(() => this.plan(), 80);
  }

  stop() {
    window.clearInterval(this.timer);
    this.timer = 0;
    const { audio, out } = this;
    if (!audio || !out) return;
    out.gain.setTargetAtTime(0, audio.currentTime, 0.1);
    window.setTimeout(() => out.disconnect(), 600);
  }

  private plan() {
    const { audio } = this;
    if (!audio) return;
    while (this.at < audio.currentTime + 0.25) {
      if (this.next === 0) {
        CHORDS.forEach((chord, bar) => {
          const start = this.at + (1 + bar * 3) * BEAT;
          chord.forEach((name, i) => this.pluck(midi(name), start + i * BEAT, i ? 0.1 : 0.2));
        });
      }
      const [name, beats] = MELODY[this.next];
      if (name) {
        const note = midi(name);
        this.pluck(note + 12, this.at, 0.34);
        const wait = Math.max(0, (this.at - audio.currentTime) * 1000);
        window.setTimeout(() => this.timer && this.onNote((note - 60) / 14), wait);
      }
      this.at += beats * BEAT;
      this.next = (this.next + 1) % MELODY.length;
    }
  }

  // A tine: one clear tone and a bright, short partial above it.
  private pluck(note: number, when: number, volume: number) {
    const audio = this.audio!;
    const pitch = 440 * 2 ** ((note - 69) / 12);
    for (const [ratio, level, fade] of [[1, 1, 1.5], [3.01, 0.22, 0.35], [6.2, 0.07, 0.12]]) {
      const tone = audio.createOscillator();
      const shape = audio.createGain();
      tone.frequency.value = pitch * ratio;
      shape.gain.setValueAtTime(0, when);
      shape.gain.linearRampToValueAtTime(volume * level, when + 0.004);
      shape.gain.exponentialRampToValueAtTime(0.0001, when + fade);
      tone.connect(shape).connect(this.out!);
      tone.start(when);
      tone.stop(when + fade + 0.05);
    }
  }
}
