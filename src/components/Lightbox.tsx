import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { IMAGES, type ImageKey } from '../data/images';

export interface LightboxItem {
  image: ImageKey;
  title: string;
  meta?: string;
  caption?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onChangeIndex }: LightboxProps) {
  const shouldReduceMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (event.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const current = items[activeIndex];
  const asset = IMAGES[current.image];
  const isFramed = 'cropFramed' in asset && Boolean(asset.cropFramed);
  const previousIndex = (activeIndex - 1 + items.length) % items.length;
  const nextIndex = (activeIndex + 1) % items.length;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.24 }}
      className="fixed inset-0 z-50 overflow-hidden bg-[#0B131B] text-white"
      onClick={onClose}
    >
      <img
        src={asset.src}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-[-8%] h-[116%] w-[116%] scale-110 object-cover opacity-20 blur-[64px] saturate-125"
      />
      <div className="pointer-events-none absolute inset-0 bg-[#061119]/78" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061119]/65 via-transparent to-[#061119]/90" />

      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-6 px-4 py-4 sm:px-7 sm:py-6" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center gap-3 rounded-full border border-white/15 bg-[#07131B]/45 px-4 py-3 shadow-[0_12px_36px_-22px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:gap-4 sm:px-5">
          <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-white/75 sm:text-[11px]">Summit House</p>
          <span className="h-4 w-px bg-white/20" aria-hidden="true" />
          <p className="text-[12px] text-white/60 sm:text-[13px]">Field archive</p>
          <span className="h-4 w-px bg-white/20" aria-hidden="true" />
          <p className="font-mono text-[11px] tabular-nums text-white/85">{String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery lightbox"
          autoFocus
          className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-[#07131B]/45 text-white backdrop-blur-xl transition-colors duration-200 hover:border-white/70 hover:bg-white hover:text-[#152B38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#061119] sm:h-12 sm:w-12"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      <motion.figure
        key={activeIndex}
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.975, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex h-full w-full items-center justify-center px-4 py-20 sm:px-20 sm:py-16 lg:px-28"
        onClick={(event) => event.stopPropagation()}
        onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null || items.length < 2) return;
          const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
          const distance = endX - touchStartX.current;
          if (Math.abs(distance) > 50) onChangeIndex(distance < 0 ? nextIndex : previousIndex);
          touchStartX.current = null;
        }}
        aria-live="polite"
      >
        <div className="relative flex h-full max-h-[calc(100svh-7rem)] w-full max-w-[1640px] items-center justify-center overflow-hidden">
          <img
            src={asset.src}
            alt={asset.alt}
            referrerPolicy="no-referrer"
            className={`max-h-full max-w-full object-contain drop-shadow-[0_30px_70px_rgba(0,0,0,0.55)] ${isFramed ? 'scale-[1.04]' : ''}`}
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061119]/95 via-[#061119]/72 to-transparent px-5 pb-5 pt-20 sm:px-8 sm:pb-7 lg:px-10 lg:pb-9">
            <div className="max-w-[860px] border-l border-white/35 pl-4 sm:pl-6">
              {current.meta && <p className="mb-2 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-white/58">{current.meta}</p>}
              <h2 className="font-serif text-[25px] leading-tight tracking-[-0.015em] text-white sm:text-[32px]">{current.title}</h2>
              <p className="mt-2 max-w-[760px] line-clamp-2 text-[14px] leading-6 text-white/65 sm:text-[15px]">{current.caption ?? asset.caption}</p>
            </div>
          </figcaption>
        </div>
      </motion.figure>

      {items.length > 1 && (
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-30 flex -translate-y-1/2 items-center justify-between px-3 sm:px-6 lg:px-8" onClick={(event) => event.stopPropagation()}>
          <button
            type="button"
            onClick={() => onChangeIndex(previousIndex)}
            aria-label="Previous photograph"
            className="pointer-events-auto grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-[#07131B]/45 text-white backdrop-blur-xl transition-colors duration-200 hover:border-white/70 hover:bg-white hover:text-[#152B38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-14 sm:w-14"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex(nextIndex)}
            aria-label="Next photograph"
            className="pointer-events-auto grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-[#07131B]/45 text-white backdrop-blur-xl transition-colors duration-200 hover:border-white/70 hover:bg-white hover:text-[#152B38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-14 sm:w-14"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}

      <p className="pointer-events-none absolute bottom-5 right-6 z-30 hidden font-mono text-[10px] tracking-[0.16em] uppercase text-white/40 lg:block">
        Arrow keys to navigate · Esc to close
      </p>
    </motion.div>
  );
}
