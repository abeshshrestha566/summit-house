import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EXPEDITIONS, type Expedition } from '../data/expeditions';
import { IMAGES } from '../data/images';

const FEATURED_SLUGS = ['everest', 'k2', 'ama-dablam', 'manaslu', 'makalu'];
const FEATURED_EXPEDITIONS = FEATURED_SLUGS
  .map((slug) => EXPEDITIONS.find((expedition) => expedition.slug === slug))
  .filter((expedition): expedition is Expedition => Boolean(expedition));

const CATEGORY_LABELS: Record<Expedition['primaryCategory'], string> = {
  '8000m': '8,000m Expedition',
  '7000m': '7,000m Expedition',
  '6000m': 'Technical Peak',
  'seven-summits': 'Seven Summits',
  trekking: 'Himalayan Trek',
};

interface FeaturedExpeditionsShowcaseProps {
  expeditions?: Expedition[];
  eyebrow?: string;
  title?: string;
  description?: string;
  backdropTop?: string;
  backdropBottom?: string;
  allHref?: string;
  allLabel?: string;
}

export function FeaturedExpeditionsShowcase({
  expeditions = FEATURED_EXPEDITIONS,
  eyebrow = 'Explore the programme',
  title = 'Featured Expeditions',
  description = 'Choose a Himalayan objective and explore the route, season, and expedition team behind it.',
  backdropTop = 'HIMALAYAN',
  backdropBottom = 'EXPEDITIONS',
  allHref = '/expeditions',
  allLabel = 'All Expeditions',
}: FeaturedExpeditionsShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);
  const slides = expeditions.length > 0 ? expeditions : FEATURED_EXPEDITIONS;
  const safeIndex = Math.min(activeIndex, slides.length - 1);
  const expedition = slides[safeIndex];
  const image = IMAGES[expedition.image];
  const detailPath = `/${expedition.routeBase}/${expedition.slug}`;
  const marqueeTransition = { duration: 42, repeat: Infinity, ease: 'linear' as const };
  const marqueeText = `${backdropTop}     ${backdropTop}     ${backdropTop}     `;
  const lowerMarqueeText = `${backdropBottom}     ${backdropBottom}     ${backdropBottom}     `;

  useEffect(() => {
    if (shouldReduceMotion || isPaused || slides.length < 2) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [activeIndex, slides.length, isPaused, shouldReduceMotion]);

  return (
    <section className="relative isolate overflow-hidden border-y border-[#E8EAE6] bg-[#F4F6F3] text-[#171A18]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.p animate={shouldReduceMotion ? undefined : { x: ['0%', '-22%'] }} transition={marqueeTransition} className="absolute left-[-15%] top-[24%] whitespace-nowrap font-sans text-[clamp(4rem,13vw,12rem)] font-medium leading-none tracking-[0.08em] text-[#DDE4DE]/75">
          {marqueeText}
        </motion.p>
        <motion.p animate={shouldReduceMotion ? undefined : { x: ['-22%', '0%'] }} transition={marqueeTransition} className="absolute left-[-15%] top-[67%] whitespace-nowrap font-sans text-[clamp(3.7rem,12vw,11rem)] font-medium leading-none tracking-[0.08em] text-[#DDE4DE]/75">
          {lowerMarqueeText}
        </motion.p>
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 py-14 min-[390px]:px-5 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
        <div className="text-center">
          <p className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#536B5B]">{eyebrow}</p>
          <h2 className="mt-2 font-serif text-[34px] leading-tight text-[#171A18] sm:text-[40px]">{title}</h2>
          <p className="mx-auto mt-2 max-w-2xl text-[13px] leading-relaxed text-[#747A75] sm:text-[14px]">{description}</p>
        </div>

        <div
          className="relative mx-auto mt-8 w-full max-w-[330px] sm:mt-10"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsPaused(false);
            }
          }}
        >
          <AnimatePresence mode="wait">
            <motion.article
              key={expedition.slug}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[3/4.2] overflow-hidden rounded-[20px] bg-[#263A30] shadow-[0_28px_65px_-30px_rgba(23,26,24,0.42)] ring-1 ring-black/5"
            >
              <Link to={detailPath} aria-label={`Explore ${expedition.name}`} className="group absolute inset-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#B5A58B]">
                <img src={image.src} alt={image.alt} referrerPolicy="no-referrer" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.035]" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#F4F6F3]/35 via-transparent via-[38%] to-[#060807]/90" aria-hidden="true" />

                <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-4 sm:p-5">
                  <span className="rounded-full bg-[#171A18] px-3 py-1 font-mono text-[8px] font-semibold tracking-[0.12em] uppercase text-white">2027 Season</span>
                  <span className="font-mono text-[9px] font-medium tracking-[0.1em] text-[#263A30]">{String(safeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
                </div>

                <div className="absolute inset-x-0 top-[8%] px-4 text-center sm:px-6">
                  <p className="font-sans text-[19px] font-extrabold leading-[1.04] tracking-[-0.035em] uppercase text-[#171A18] sm:text-[22px]">With the highest in<br />Himalaya peaks</p>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="font-mono text-[8px] font-medium tracking-[0.16em] uppercase text-white/75">{expedition.elevationDisplay} <span className="px-1.5 text-[#B5A58B]">/</span> {expedition.durationDisplay}</p>
                  <div className="mt-2 flex items-end justify-between gap-3">
                    <span className="font-serif text-[25px] leading-tight text-white sm:text-[29px]">{expedition.name}</span>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#171A18] transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] text-white/75">{expedition.region}</p>
                </div>
              </Link>
            </motion.article>
          </AnimatePresence>

          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5" role="group" aria-label="Choose a featured expedition">
              {slides.map((item, index) => (
                <button key={item.slug} type="button" onClick={() => setActiveIndex(index)} aria-label={`Show ${item.name}`} aria-pressed={index === safeIndex} className="group flex h-6 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#536B5B]">
                  <span className={`h-[3px] rounded-full transition-all ${index === safeIndex ? 'w-7 bg-[#263A30]' : 'w-2 bg-[#B8C0B9] group-hover:bg-[#536B5B]'}`} />
                </button>
              ))}
            </div>
            <Link to={allHref} className="group inline-flex items-center gap-1.5 font-mono text-[9px] font-medium tracking-[0.14em] uppercase text-[#263A30] transition-colors hover:text-[#536B5B]">
              {allLabel} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
