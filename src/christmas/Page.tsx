import { useCallback, useEffect, useRef, useState } from 'react';
import { FiArrowLeft, FiPause, FiPlay, FiRotateCcw } from 'react-icons/fi';
import { TbCode, TbConfetti, TbGalaxy, TbGift, TbMusic, TbMusicOff } from 'react-icons/tb';
import { useLanguage } from '../hooks/useLanguage';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { CodePanel, type CodePanelHandle } from './CodePanel';
import { MusicBox } from './music';
import { DONE, Night, type Unwrapped } from './tree';
import { WishCard } from './WishCard';
import { drawWish, WISHES } from './wishes';

const COPY = {
  en: {
    greeting: 'MERRY CHRISTMAS',
    for: 'FOR',
    alt: 'A Christmas night drawn with letters: a turning tree with lights and a gold star, gifts, a toy train, northern lights, falling snow, and fireworks',
    hint: 'Tap a gift for a wish, or the sky for fireworks. Drag to turn the tree.',
    gift: 'Open a gift',
    close: 'Close',
    fireworks: 'Fireworks',
    transform: 'Transform',
    music: 'Music',
    code: 'Code',
    replay: 'Replay',
    play: 'Play',
    pause: 'Pause',
    language: 'Auf Deutsch',
    credit: 'Inspired by the ASCII tree of',
  },
  de: {
    greeting: 'FROHE WEIHNACHTEN',
    for: 'FÜR',
    alt: 'Eine Weihnachtsnacht aus Buchstaben: ein drehender Baum mit Lichtern und goldenem Stern, Geschenke, eine Spielzeugeisenbahn, Polarlichter, Schnee und Feuerwerk',
    hint: 'Tippen Sie auf ein Geschenk für einen Wunsch oder in den Himmel für ein Feuerwerk. Ziehen Sie, um den Baum zu drehen.',
    gift: 'Geschenk öffnen',
    close: 'Schließen',
    fireworks: 'Feuerwerk',
    transform: 'Verwandeln',
    music: 'Musik',
    code: 'Code',
    replay: 'Von vorn',
    play: 'Abspielen',
    pause: 'Pause',
    language: 'In English',
    credit: 'Inspiriert vom ASCII-Baum von',
  },
};

/** A name can be passed as /christmas/#to=Anna. It stays in the browser. */
function readGuest() {
  try {
    const name = new URLSearchParams(window.location.hash.slice(1)).get('to') ?? '';
    return name.normalize('NFC').replace(/[^\p{L}\p{N} .&'-]/gu, '').trim().slice(0, 24).toUpperCase();
  } catch {
    return '';
  }
}

export function Page() {
  const { lang, toggleLanguage } = useLanguage();
  const copy = COPY[lang];
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(true);
  const [music, setMusic] = useState(false);
  const [code, setCode] = useState(false);
  const [touched, setTouched] = useState(false);
  const [guest, setGuest] = useState(readGuest);
  const [wish, setWish] = useState<{ index: number; gift: Unwrapped } | null>(null);

  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLElement>(null);
  const night = useRef<Night | null>(null);
  const box = useRef<MusicBox | null>(null);
  const panel = useRef<CodePanelHandle>(null);

  useEffect(() => {
    const scene = new Night(canvas.current!);
    night.current = scene;
    scene.onFrame = ({ clock, fps }) => panel.current?.follow(clock, fps);

    const fit = () => scene.resize(stage.current!.clientWidth, stage.current!.clientHeight);
    fit();
    const sizes = new ResizeObserver(fit);
    sizes.observe(stage.current!);
    // The letters are printed once, so print them again when the web font arrives.
    document.fonts?.load('500 12px "JetBrains Mono"', 'ABCÁÀ').then(() => night.current === scene && fit());

    const music = new MusicBox();
    music.onNote = (height) => scene.strike(height);
    box.current = music;

    const onHash = () => setGuest(readGuest());
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      sizes.disconnect();
      scene.pause();
      music.stop();
      night.current = null;
    };
  }, []);

  useEffect(() => {
    if (playing) night.current?.play();
    else night.current?.pause();
  }, [playing]);

  // With reduced motion, show the finished night and wait for the visitor to press play.
  useEffect(() => {
    if (!reduced) return;
    setPlaying(false);
    night.current?.seek(DONE);
  }, [reduced]);

  useEffect(() => {
    const scene = night.current;
    if (!scene) return;
    scene.greeting = copy.greeting;
    scene.guest = guest && `${copy.for} ${guest}`;
    scene.resize(stage.current!.clientWidth, stage.current!.clientHeight);
    document.documentElement.lang = lang;
  }, [copy, guest, lang]);

  useEffect(() => {
    if (!music) return;
    const player = box.current!;
    player.start();
    const onHide = () => (document.hidden ? player.stop() : player.start());
    document.addEventListener('visibilitychange', onHide);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      player.stop();
    };
  }, [music]);

  const unwrap = (gift: Unwrapped) => {
    setWish({ index: drawWish(), gift });
    setTouched(true);
  };
  const closeWish = useCallback(() => {
    night.current?.closeGift();
    setWish(null);
  }, []);

  const drag = useRef<{ x: number; time: number; path: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, time: e.timeStamp, path: 0 };
    night.current?.hold(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const { clientWidth, clientHeight } = stage.current!;
    if (!drag.current) {
      night.current?.hover(e.clientY / clientHeight, (e.movementX / clientWidth) * 0.5);
      const over = e.pointerType === 'mouse' && night.current?.point(e.clientX, e.clientY);
      canvas.current!.style.cursor = over ? 'pointer' : '';
      return;
    }
    const by = e.clientX - drag.current.x;
    drag.current.path += Math.abs(by);
    if (drag.current.path > 5) night.current?.turnBy(by, (e.timeStamp - drag.current.time) / 1000);
    drag.current.x = e.clientX;
    drag.current.time = e.timeStamp;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (drag.current && drag.current.path <= 5) {
      const gift = night.current?.openAt(e.clientX, e.clientY);
      if (gift) unwrap(gift);
      else if (wish) closeWish();
      else night.current?.launch(e.clientX, e.clientY);
    }
    onPointerCancel();
    setTouched(true);
  };
  const onPointerCancel = () => {
    drag.current = null;
    night.current?.hold(false);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    night.current?.turnBy(e.key === 'ArrowLeft' ? -24 : 24, 0.12);
  };

  const wake = () => setPlaying(true);
  const fireworks = () => {
    wake();
    const { clientWidth: w, clientHeight: h } = stage.current!;
    [0.18, 0.82, 0.34, 0.68].forEach((x, i) =>
      setTimeout(() => night.current?.launch(w * x, h * (0.16 + 0.14 * Math.random())), i * 260),
    );
  };

  const button =
    'flex h-11 min-w-11 items-center justify-center gap-2 rounded-full px-3 text-[13px] font-medium text-slate-200 transition-colors hover:bg-white/12 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-300 aria-pressed:bg-amber-300/15 aria-pressed:text-amber-200 cursor-pointer';
  const actions = [
    { label: copy.gift, icon: TbGift, run: () => night.current && unwrap(night.current.openAny()) },
    { label: copy.fireworks, icon: TbConfetti, run: fireworks },
    { label: copy.transform, icon: TbGalaxy, run: () => { wake(); setWish(null); night.current?.transform(); } },
    { label: copy.music, icon: music ? TbMusic : TbMusicOff, run: () => setMusic((m) => !m), pressed: music },
    { label: copy.code, icon: TbCode, run: () => setCode((c) => !c), pressed: code },
    { label: copy.replay, icon: FiRotateCcw, run: () => { setWish(null); night.current?.seek(0); wake(); } },
    { label: playing ? copy.pause : copy.play, icon: playing ? FiPause : FiPlay, run: () => setPlaying((p) => !p) },
  ];

  return (
    <main
      ref={stage}
      className="fixed inset-0 h-dvh overflow-hidden bg-[radial-gradient(ellipse_90%_70%_at_50%_72%,#0d1a3a_0%,#060b1c_45%,#02040a_100%)] text-slate-200"
    >
      <h1 className="sr-only">{copy.greeting}{guest && ` ${copy.for} ${guest}`}</h1>
      <canvas
        ref={canvas}
        role="img"
        aria-label={copy.alt}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onKeyDown={onKeyDown}
        className="absolute inset-0 h-full w-full cursor-crosshair touch-none select-none outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-300/60"
      />

      <a href="/" className={`${button} absolute left-3 top-3`}>
        <FiArrowLeft size={16} aria-hidden="true" />
        Linh Phuc Ngo
      </a>
      <button type="button" onClick={toggleLanguage} aria-label={copy.language} className={`${button} absolute right-3 top-3`}>
        {lang === 'en' ? 'DE' : 'EN'}
      </button>

      <p
        className={`pointer-events-none absolute inset-x-10 top-16 text-center text-sm text-slate-300 transition-opacity duration-700 lg:inset-x-auto lg:bottom-6 lg:left-6 lg:top-auto lg:w-52 lg:text-left lg:text-[13px] lg:leading-relaxed ${
          touched ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {copy.hint}
      </p>

      <p role="status" className="sr-only">{wish && WISHES[wish.index][lang]}</p>
      {wish && (
        <WishCard
          text={WISHES[wish.index][lang]}
          gift={wish.gift}
          still={reduced}
          closeLabel={copy.close}
          onClose={closeWish}
        />
      )}

      {code && <CodePanel ref={panel} credit={copy.credit} />}

      <div className="absolute inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] flex justify-center">
        <div className="flex rounded-full border border-white/10 bg-[#04070f]/70 px-1 backdrop-blur-sm">
          {actions.map(({ label, icon: Icon, run, pressed }, i) => (
            <button key={i} type="button" onClick={run} aria-pressed={pressed} aria-label={label} title={label} className={button}>
              <Icon size={18} aria-hidden="true" />
              <span className="hidden lg:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
