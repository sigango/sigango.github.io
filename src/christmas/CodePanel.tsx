import { forwardRef, useImperativeHandle, useMemo, useRef } from 'react';
import { DONE, STAGES } from './tree';
import source from './tree.ts?raw';

const LINE_HEIGHT = 18;
const LINES = source.trimEnd().split('\n');

/** First and last line (0-based) of a function or method in the printed source. */
function findBlock(name: string): [number, number] {
  const start = LINES.findIndex((l) => new RegExp(`^\\s*(function )?${name}\\(.*\\{$`).test(l));
  if (start < 0) return [0, 0];
  const indent = LINES[start].match(/^\s*/)![0];
  return [start, LINES.findIndex((l, i) => i > start && l === `${indent}}`)];
}

const BLOCKS = STAGES.map((s) => ({ ...s, lines: findBlock(s.name) }));
const NIGHT = ['drawAurora', 'drawSleigh', 'drawTrain', 'drawSurprise', 'drawComets', 'drawFireworks', 'drawIce', 'paint'].map(
  (name) => ({ name, lines: findBlock(name) }),
);

/** The function at work, and the line that belongs to this moment. */
function locate(clock: number) {
  const stage = BLOCKS.find((b) => clock < b.to);
  if (stage) {
    const [a, b] = stage.lines;
    const t = Math.max(0, (clock - stage.from) / (stage.to - stage.from));
    return { name: stage.name, line: Math.round(a + (b - a) * t) };
  }
  // Afterwards, visit the functions that keep the night alive.
  const t = Math.max(0, clock - DONE) / 7;
  const { name, lines: [a, b] } = NIGHT[Math.floor(t) % NIGHT.length];
  return { name, line: Math.round(a + (b - a) * (t % 1)) };
}

const TOKEN =
  /(\/\/.*|\/\*.*\*\/)|('(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|function|return|for|of|if|else|new|class|private|export|import|from|interface|type|continue|break|as)\b|\b(\d[\w.]*)\b|(\w+)(?=\()/g;
const TOKEN_CLASS = ['', 'text-slate-500 italic', 'text-amber-200', 'text-violet-400', 'text-cyan-300', 'text-indigo-300'];

function Code({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let at = 0;
  for (const m of text.matchAll(TOKEN)) {
    const kind = m.slice(1).findIndex((g) => g !== undefined) + 1;
    if (m.index > at) parts.push(text.slice(at, m.index));
    parts.push(<span key={m.index} className={TOKEN_CLASS[kind]}>{m[0]}</span>);
    at = m.index + m[0].length;
  }
  parts.push(text.slice(at));
  return <>{parts}</>;
}

export interface CodePanelHandle {
  follow: (clock: number, fps: number) => void;
}

export const CodePanel = forwardRef<CodePanelHandle, { credit: string }>(function CodePanel({ credit }, ref) {
  const room = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const status = useRef<HTMLSpanElement>(null);

  useImperativeHandle(ref, () => ({
    follow(clock, fps) {
      if (!room.current || !list.current || !mark.current || !status.current) return;
      const { name, line } = locate(clock);
      const height = room.current.clientHeight;
      const top = Math.max(0, Math.min(LINES.length * LINE_HEIGHT - height, (line + 0.5) * LINE_HEIGHT - height * 0.45));
      list.current.style.transform = `translateY(${-top}px)`;
      mark.current.style.transform = `translateY(${line * LINE_HEIGHT}px)`;
      status.current.textContent = `${name}()  ${fps.toFixed(0)} fps`;
    },
  }));

  const listing = useMemo(
    () =>
      LINES.map((line, i) => (
        <div key={i} className="flex whitespace-pre" style={{ height: LINE_HEIGHT }}>
          <span className="w-10 shrink-0 pr-3 text-right text-slate-600">{i + 1}</span>
          <span><Code text={line} /></span>
        </div>
      )),
    [],
  );

  return (
    <aside className="absolute inset-x-3 bottom-20 z-10 flex h-[34dvh] flex-col overflow-hidden rounded-xl border border-slate-700/60 bg-[#04070f]/85 font-mono text-[11px] text-slate-300 backdrop-blur-sm lg:inset-x-auto lg:bottom-20 lg:right-5 lg:top-16 lg:h-auto lg:w-[440px]">
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 px-4 py-2.5">
        <span>tree.ts</span>
        <span ref={status} aria-hidden="true" className="truncate whitespace-pre text-amber-300" />
      </div>
      <div ref={room} aria-hidden="true" className="relative flex-1 overflow-hidden leading-[18px] [font-variant-ligatures:none]">
        <div ref={list} className="absolute inset-x-0 top-0 transition-transform duration-300 ease-out motion-reduce:transition-none">
          <div ref={mark} className="absolute inset-x-0 top-0 bg-amber-300/12" style={{ height: LINE_HEIGHT }} />
          <div className="relative">{listing}</div>
        </div>
      </div>
      <p className="border-t border-slate-800 px-4 py-2 font-sans text-xs text-slate-400">
        {credit}{' '}
        <a
          href="https://www.instagram.com/reel/DfoWsojSWA2/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-200 underline decoration-slate-600 underline-offset-4 hover:text-white"
        >
          @dwcminh.ascii
        </a>
      </p>
    </aside>
  );
});
