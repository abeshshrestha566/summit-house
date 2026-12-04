import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { IMAGES, type ImageKey } from '../data/images';

interface RangePeak {
  slug: string;
  name: string;
  location: string;
  elevation: string;
  summary: string;
  image: ImageKey;
  objectPosition: string;
}

const RANGE_PEAKS: RangePeak[] = [
  {
    slug: 'everest',
    name: 'Everest',
    location: 'Nepal',
    elevation: '8,848.86 m',
    summary:
      'The highest objective on earth, run with a one-to-one Sherpa ratio above Camp II and unlimited oxygen protocol.',
    image: 'everestDawn',
    objectPosition: '78% 42%',
  },
  {
    slug: 'k2',
    name: 'K2',
    location: 'Pakistan',
    elevation: '8,611 m',
    summary:
      'The Savage Mountain of the Karakoram, approached via the Abruzzi Spur with elite high-altitude Sherpa and rope-fixing specialists.',
    image: 'k2Karakoram',
    objectPosition: '68% 40%',
  },
  {
    slug: 'ama-dablam',
    name: 'Ama Dablam',
    location: 'Nepal',
    elevation: '6,812 m',
    summary:
      'The granite and fluted ice jewel of the Khumbu—an iconic technical ridge ascent framed directly above Pangboche.',
    image: 'amaDablam',
    objectPosition: '70% 35%',
  },
  {
    slug: 'manaslu',
    name: 'Manaslu',
    location: 'Nepal',
    elevation: '8,163 m',
    summary:
      'Autumn’s premier eight-thousander in Gorkha District, guided cleanly across every glacier stage to the true summit pinnacle.',
    image: 'manasluMassif',
    objectPosition: '72% 45%',
  },
  {
    slug: 'makalu',
    name: 'Makalu',
    location: 'Nepal',
    elevation: '8,485 m',
    summary:
      'An isolated granite pyramid east of Everest demanding sustained mixed climbing and disciplined upper-camp staging.',
    image: 'baseCamp',
    objectPosition: '66% 42%',
  },
];

export function TheRangeSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activePeak = RANGE_PEAKS[activeIndex] ?? RANGE_PEAKS[0];
  const activeImage = IMAGES[activePeak.image];
  const isCropFramed = 'cropFramed' in activeImage && Boolean(activeImage.cropFramed);

  return (
    <section
      aria-label="Signature Peaks Range Showcase"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden border-b border-[#E8EAE6] bg-[#10161B] text-white sm:min-h-[82vh]"
    >
      {/* Crossfading Full-Bleed Alpine Backdrop Framed Right */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <AnimatePresence mode="wait">
          <motion.img
            key={activePeak.slug}
            src={activeImage.src}
            alt={activeImage.alt}
            referrerPolicy="no-referrer"
            style={{ objectPosition: activePeak.objectPosition }}
            initial={
              shouldReduceMotion
                ? { opacity: 1, scale: isCropFramed ? 1.16 : 1 }
                : { opacity: 0.2, scale: isCropFramed ? 1.22 : 1.07 }
            }
            animate={{
              opacity: 1,
              scale: isCropFramed ? 1.16 : 1.02,
            }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0.15 }}
            transition={{
              opacity: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 9, ease: 'easeOut' },
            }}
            className="h-full w-full object-cover brightness-90 contrast-105 saturate-75"
          />
        </AnimatePresence>

        {/* Left Atmospheric Steel-Charcoal Scrim Preserving Right Peak Spire */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E141A]/95 via-[#0E141A]/62 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1014]/92 via-transparent to-[#0E141A]/45" />
        <div className="absolute inset-0 brightness-200 mix-blend-screen opacity-40" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1360px] flex-col justify-between px-4 py-12 min-[390px]:px-5 sm:min-h-[82vh] sm:px-6 sm:py-16 lg:px-12 lg:py-20">
        {/* Top Kicker */}
        <p className="font-mono text-[11px] font-medium tracking-[0.26em] uppercase text-[#AEBFC9]">
          The Range
        </p>

        {/* Left-Aligned Monumental Peak Lockup */}
        <div className="my-12 max-w-[660px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePeak.slug}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-white/65 tabular-nums">
                {activePeak.location} · {activePeak.elevation}
              </p>

              <h2 className="mt-3 font-sans text-[54px] font-extrabold leading-[0.88] tracking-[-0.025em] uppercase text-white sm:text-[84px] lg:text-[112px]">
                {activePeak.name}
              </h2>

              <p className="mt-5 max-w-[430px] text-[15px] font-light leading-[1.6] text-white/78">
                {activePeak.summary}
              </p>

              <div className="mt-8">
                <Link
                  to={`/expeditions/${activePeak.slug}`}
                  className="group inline-flex items-center gap-3 border border-white/30 bg-white/[0.03] px-6 py-3.5 font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-white/95 transition-colors hover:border-white hover:bg-white hover:text-[#171A18] whitespace-nowrap shrink-0"
                >
                  <span>View Expedition</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Left-Constrained 5-Tab Peak Selector Strip */}
        <div
          role="tablist"
          aria-label="Select featured Himalayan or Karakoram peak"
          className="grid w-full max-w-[660px] grid-cols-2 gap-4 sm:grid-cols-5 sm:gap-5"
        >
          {RANGE_PEAKS.map((peak, idx) => {
            const isSelected = idx === activeIndex;

            return (
              <button
                key={peak.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className="group relative border-t border-white/20 pt-3.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#AEBFC9]"
              >
                {isSelected && (
                  <motion.span
                    layoutId="range-active-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-x-0 top-0 h-[2px] bg-[#AEBFC9]"
                  />
                )}

                <span
                  className={`block font-mono text-[11px] font-medium tracking-[0.16em] uppercase transition-colors truncate ${
                    isSelected ? 'text-white' : 'text-white/50 group-hover:text-white/85'
                  }`}
                >
                  {peak.name}
                </span>
                <span
                  className={`mt-1 block font-mono text-[10px] tracking-[0.14em] uppercase tabular-nums transition-colors ${
                    isSelected ? 'text-white/75' : 'text-white/35 group-hover:text-white/60'
                  }`}
                >
                  {peak.elevation}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
