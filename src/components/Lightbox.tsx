import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { IMAGES, type ImageKey } from '../data/images';

export interface LightboxItem {
  image: ImageKey;
  title: string;
  caption?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onChangeIndex }: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const current = items[activeIndex];
  const asset = IMAGES[current.image];
  const isFramed = 'cropFramed' in asset && Boolean(asset.cropFramed);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#171A18]/95 p-6 text-white"
      onClick={onClose}
    >
      <div className="flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
        <p className="text-[13px] text-white/70 tabular-nums">
          {activeIndex + 1} / {items.length} · {current.title}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery lightbox"
          className="flex h-10 w-10 items-center justify-center border border-white/20 text-white hover:bg-white/10 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative mx-auto flex max-h-[75vh] w-full max-w-5xl items-center justify-center overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={asset.src}
          alt={asset.alt}
          referrerPolicy="no-referrer"
          className={`max-h-[75vh] w-auto object-contain ${isFramed ? 'scale-[1.12]' : ''}`}
        />
      </div>

      <div className="flex items-center justify-between gap-4" onClick={(e) => e.stopPropagation()}>
        <p className="font-serif text-[17px] text-white/85">{current.caption ?? asset.caption}</p>
        {items.length > 1 && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
              aria-label="Previous image"
              className="flex h-10 w-10 items-center justify-center border border-white/20 text-white hover:bg-white/10 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              aria-label="Next image"
              className="flex h-10 w-10 items-center justify-center border border-white/20 text-white hover:bg-white/10 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
