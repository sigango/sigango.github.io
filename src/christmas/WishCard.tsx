import { useLayoutEffect, useRef } from 'react';
import { FiX } from 'react-icons/fi';
import type { Unwrapped } from './tree';

interface Props {
  text: string;
  gift: Unwrapped;
  still: boolean; // the visitor prefers less motion
  closeLabel: string;
  onClose: () => void;
}

/** A wish. Its letters jump out of the gift and land in reading order. */
export function WishCard({ text, gift, still, closeLabel, onClose }: Props) {
  const card = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useLayoutEffect(() => {
    if (still) return;
    const letters = card.current!.querySelectorAll<HTMLElement>('[data-letter]');
    const places = [...letters].map((l) => l.getBoundingClientRect());
    card.current!.animate(
      [{ backgroundColor: 'transparent', borderColor: 'transparent', boxShadow: 'none' }, {}],
      { duration: 700, delay: 250, fill: 'backwards' },
    );
    letters.forEach((letter, i) => {
      const x = gift.x - places[i].left;
      const y = gift.y - places[i].top;
      const side = (i % 2 ? 1 : -1) * (40 + (i % 7) * 14);
      letter.animate(
        [
          { transform: `translate(${x}px, ${y}px) scale(0.2)`, opacity: 0, color: gift.ribbon },
          {
            transform: `translate(${x * 0.45 + side}px, ${Math.min(y * 0.2, 0) - 70}px) scale(1.5) rotate(${side * 2}deg)`,
            opacity: 1,
            color: gift.ribbon,
            offset: 0.55,
          },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 1000, delay: 220 + i * 16, easing: 'cubic-bezier(0.3, 0.7, 0.3, 1)', fill: 'backwards' },
      );
    });
  }, [text, gift, still]);

  return (
    <div className="pointer-events-none absolute inset-x-4 top-[30%] z-20 flex justify-center">
      <div
        ref={card}
        className="pointer-events-auto relative max-w-xl rounded-2xl border bg-[#04070f]/85 px-7 pb-7 pt-8 text-center font-mono text-lg leading-relaxed text-white shadow-2xl shadow-black/60 sm:px-12 sm:text-xl"
        style={{ borderColor: gift.paper }}
      >
        <p aria-hidden="true" className="text-balance">
          {text.split(' ').map((word, w) => (
            <span key={w}>
              {w > 0 && ' '}
              <span className="inline-block">
                {[...word].map((letter, i) => (
                  <span key={i} data-letter className="inline-block">
                    {letter}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          title={closeLabel}
          className="absolute right-0 top-0 flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl text-slate-400 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-300"
        >
          <FiX size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
