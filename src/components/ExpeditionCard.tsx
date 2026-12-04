import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Expedition } from '../data/expeditions';
import { IMAGES, type ImageKey } from '../data/images';

interface ExpeditionCardProps {
  expedition: Expedition;
}

export function ExpeditionCard({ expedition }: ExpeditionCardProps) {
  const detailPath = `/${expedition.routeBase}/${expedition.slug}`;
  const shouldReduceMotion = useReducedMotion();
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const asset = IMAGES[expedition.image];
  const isFramed = 'cropFramed' in asset && Boolean(asset.cropFramed);

  const { scrollYProgress } = useScroll({
    target: imageFrameRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const parallaxScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.02, 1.07, 1.12]);

  return (
    <motion.article
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={{
        rest: { y: 0 },
        hover: shouldReduceMotion ? { y: 0 } : { y: -4 },
      }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8EAE6] bg-white shadow-[0_8px_28px_-22px_rgba(23,26,24,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C5CEC6] hover:shadow-[0_22px_45px_-28px_rgba(23,26,24,0.32)]"
    >
      {/* Top hairline reveal on hover */}
      <motion.span
        aria-hidden="true"
        variants={{
          rest: { scaleX: 0 },
          hover: { scaleX: 1 },
        }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left bg-[#536B5B]"
      />

      <Link to={detailPath} className="block overflow-hidden">
        <div
          ref={imageFrameRef}
          className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F8F6]"
        >
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : { y: parallaxY, scale: parallaxScale }
            }
            className="relative -top-[10%] h-[120%] w-full will-change-transform"
          >
            <img
              src={asset.src}
              alt={asset.alt}
              referrerPolicy="no-referrer"
              loading="lazy"
              className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                isFramed ? 'scale-[1.16] group-hover:scale-[1.2]' : ''
              }`}
            />
          </motion.div>
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171A18]/28 via-transparent to-transparent"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-4">
            <span className="max-w-[70%] truncate rounded-full border border-white/50 bg-white/90 px-3 py-1.5 text-[10px] font-semibold tracking-[0.08em] uppercase text-[#263A30] shadow-sm backdrop-blur-sm">
              {CATEGORY_LABEL_MAP[expedition.primaryCategory]}
            </span>
            <span className="shrink-0 rounded-full bg-[#17211C]/75 px-3 py-1.5 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
              {expedition.elevationDisplay}
            </span>
          </div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4 min-[390px]:p-5 sm:p-6">
        <div>
          <p className="truncate text-[11px] font-medium tracking-[0.04em] text-[#737B74]">{expedition.location}</p>
          <h3 className="mt-2 font-serif text-[26px] leading-[1.08] text-[#171A18] min-[390px]:text-[28px]">
            <Link to={detailPath} className="hover:text-[#536B5B] transition-colors">
              {expedition.name}
            </Link>
          </h3>

          <p className="mt-1 text-[13px] text-[#747A75]">{expedition.subtitle}</p>

          <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl bg-[#F7F8F6] p-4 text-[11px]">
            <div>
              <dt className="text-[#737B74]">Duration</dt>
              <dd className="mt-0.5 font-medium tabular-nums text-[#171A18]">
                {expedition.durationDisplay}
              </dd>
            </div>
            <div>
              <dt className="text-[#737B74]">Best Season</dt>
              <dd className="mt-0.5 font-medium text-[#171A18]">{expedition.bestSeason}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[#737B74]">Grade &amp; Logistics</dt>
              <dd className="mt-0.5 font-medium text-[#171A18]">{expedition.difficulty}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-5 flex flex-col items-stretch gap-3 border-t border-[#E8EAE6] pt-4 min-[390px]:flex-row min-[390px]:items-center min-[390px]:justify-between">
          <span className="text-[12px] text-[#747A75] transition-colors group-hover:text-[#536B5B]">
            {expedition.region}
          </span>
          <Link
            to={detailPath}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#263A30] px-4 py-2.5 text-[12px] font-medium text-white transition-colors hover:bg-[#536B5B]"
          >
            <span>View Expedition</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

const CATEGORY_LABEL_MAP: Record<Expedition['primaryCategory'], string> = {
  '8000m': '8,000m Peaks',
  '7000m': '7,000m Peaks',
  '6000m': 'Technical Peaks',
  'seven-summits': 'Seven Summits',
  trekking: 'Himalayan Treks',
};

function formatShortGrade(difficulty: Expedition['difficulty']): string {
  return difficulty.replace('Alpine ', '').replace(' (Extreme)', '');
}

function formatShortLocation(location: string): string {
  const parts = location.split(',').map((s) => s.trim());
  return parts[parts.length - 1] || location;
}

function formatShortSeason(season: string): string {
  return season.replace(/\s*\([^)]*\)/g, '').trim();
}

interface FeaturedExpeditionCardProps {
  expedition: Expedition;
  imageOverride?: ImageKey;
}

export function FeaturedExpeditionCard({
  expedition,
  imageOverride,
}: FeaturedExpeditionCardProps) {
  const detailPath = `/${expedition.routeBase}/${expedition.slug}`;
  const shouldReduceMotion = useReducedMotion();
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const imageKey = imageOverride ?? expedition.image;
  const asset = IMAGES[imageKey];
  const isFramed = 'cropFramed' in asset && Boolean(asset.cropFramed);
  const { scrollYProgress } = useScroll({ target: imageFrameRef, offset: ['start end', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const parallaxScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.02, 1.06, 1.1]);

  return (
    <motion.article
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={{ rest: { y: 0 }, hover: shouldReduceMotion ? { y: 0 } : { y: -4 } }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8EAE6] bg-white shadow-[0_14px_38px_-32px_rgba(23,26,24,0.34)] transition-all duration-300 hover:border-[#B5A58B] hover:shadow-[0_24px_50px_-32px_rgba(23,26,24,0.3)]"
    >
      <motion.span aria-hidden="true" variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }} transition={{ duration: 0.28 }} className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left bg-[#536B5B]" />
      <Link to={detailPath} className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#536B5B]">
        <div ref={imageFrameRef} className="relative aspect-[16/10] w-full overflow-hidden bg-[#263A30]">
          <motion.div style={shouldReduceMotion ? undefined : { y: parallaxY, scale: parallaxScale }} className="relative -top-[10%] h-[120%] w-full will-change-transform">
            <img src={asset.src} alt={asset.alt} referrerPolicy="no-referrer" loading="lazy" className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${isFramed ? 'scale-[1.16] group-hover:scale-[1.2]' : ''}`} />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141816]/55 via-transparent to-[#141816]/10" aria-hidden="true" />
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-4 font-mono text-[9px] tracking-[0.12em] uppercase text-white sm:p-5">
            <span className="max-w-[70%] truncate rounded-full border border-white/35 bg-[#171A18]/45 px-3 py-1.5 backdrop-blur-sm">{CATEGORY_LABEL_MAP[expedition.primaryCategory]}</span>
            <span className="shrink-0 rounded-full border border-white/35 bg-[#171A18]/45 px-3 py-1.5 tabular-nums backdrop-blur-sm">{expedition.elevationDisplay}</span>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="font-mono text-[9px] font-medium tracking-[0.16em] uppercase text-[#536B5B]">{expedition.region}</p>
          <h3 className="mt-1.5 font-serif text-[27px] leading-tight tracking-[-0.02em] text-[#171A18] sm:text-[30px]">{expedition.name}</h3>
          <p className="mt-1 text-[13px] leading-relaxed text-[#747A75]">{expedition.subtitle}</p>
          <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-[#E8EAE6] py-4">
            <div>
              <dt className="font-mono text-[9px] tracking-[0.12em] uppercase text-[#747A75]">Duration</dt>
              <dd className="mt-1 text-[12px] font-medium text-[#171A18]">{expedition.durationDisplay}</dd>
            </div>
            <div>
              <dt className="font-mono text-[9px] tracking-[0.12em] uppercase text-[#747A75]">Best Season</dt>
              <dd className="mt-1 text-[12px] font-medium text-[#171A18]">{formatShortSeason(expedition.bestSeason)}</dd>
            </div>
          </dl>
          <div className="mt-auto flex items-center justify-between gap-3 pt-4">
            <span className="max-w-[70%] truncate text-[11px] text-[#747A75]">{formatShortGrade(expedition.difficulty)}</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.13em] uppercase text-[#263A30] transition-colors group-hover:text-[#536B5B] whitespace-nowrap">
              Explore <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
