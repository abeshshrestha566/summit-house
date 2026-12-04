import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Compass, Map, Mountain } from 'lucide-react';
import { IMAGES } from '../data/images';

const HERO_ACTION_TILES = [
  {
    to: '/expeditions',
    label: 'All Expeditions',
    icon: Compass,
  },
  {
    to: '/8000m-peaks',
    label: '8,000m Peaks',
    icon: Mountain,
  },
  {
    to: '/trekking',
    label: 'Himalayan Treks',
    icon: Map,
  },
  {
    to: '/enquire',
    label: 'Enquire Now',
    icon: ArrowUpRight,
  },
] as const;

export function MotionHero() {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const springNormX = useSpring(normX, { stiffness: 75, damping: 24, mass: 0.55 });
  const springNormY = useSpring(normY, { stiffness: 75, damping: 24, mass: 0.55 });

  const mountainMouseX = useTransform(springNormX, [-1, 1], [10, -10]);
  const mountainMouseY = useTransform(springNormY, [-1, 1], [6, -6]);
  const foregroundMouseX = useTransform(springNormX, [-1, 1], [-12, 12]);
  const contentMouseY = useTransform(springNormY, [-1, 1], [-4, 4]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    damping: 34,
    stiffness: 200,
    mass: 0.45,
  });

  const mountainScrollY = useTransform(smoothScroll, [0, 1], ['0%', '14%']);
  const mountainScrollScale = useTransform(smoothScroll, [0, 1], [1.03, 1.12]);
  const ridgeScrollY = useTransform(smoothScroll, [0, 1], ['0%', '5%']);
  const copyScrollY = useTransform(smoothScroll, [0, 1], [0, 68]);
  const copyOpacity = useTransform(smoothScroll, [0, 0.72], [1, 0]);

  return (
    <section
      ref={heroRef}
      onMouseLeave={() => {
        normX.set(0);
        normY.set(0);
      }}
      onMouseMove={(e) => {
        const rect = heroRef.current?.getBoundingClientRect();
        if (!rect) return;
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;
        normX.set((relX / rect.width) * 2 - 1);
        normY.set((relY / rect.height) * 2 - 1);
      }}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#060807] text-white sm:min-h-[96vh]"
    >
      {/* LAYER 1 (z-[1]): Sunlit Everest & Khumbu Massif Under Crisp Alpine Sky */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { y: mountainScrollY, scale: mountainScrollScale, x: mountainMouseX }
        }
        className="pointer-events-none absolute -inset-y-8 -inset-x-6 z-[1] will-change-transform"
        aria-hidden="true"
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { y: mountainMouseY }}
          initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0.72, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full"
        >
          <img
            src={IMAGES.everestDawn.src}
            alt={IMAGES.everestDawn.alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[58%_36%] brightness-[1.03] contrast-[1.08] saturate-[1.06] sm:object-[center_36%]"
          />
        </motion.div>

        {/* Subtle Top Header Readability Scrim Over Clear Sky */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#09131D]/45 via-[#09131D]/12 to-transparent" />
      </motion.div>

      {/* LAYER 2 (z-[3]): Drifting High-Altitude Cloud & Ridge Spindrift Atmosphere */}
      {!shouldReduceMotion && (
        <div
          className="pointer-events-none absolute inset-0 z-[3] overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            animate={{ x: [-24, 28, -24], opacity: [0.18, 0.32, 0.18] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-[10%] top-[24%] h-36 w-[38rem] rounded-full bg-white/30 blur-[56px] will-change-transform"
          />
          <motion.div
            animate={{ x: [20, -26, 20], opacity: [0.14, 0.28, 0.14] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-[14%] top-[52%] h-28 w-[32rem] rounded-full bg-[#DCE6EE]/25 blur-[48px] will-change-transform"
          />
        </div>
      )}

      {/* LAYER 3 (z-[5]): Diagonal Shadowed Moraine Slope Silhouette Separating Snow Wall & Text Valley */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: ridgeScrollY, x: foregroundMouseX }}
        className="pointer-events-none absolute inset-x-[-4%] bottom-[-2%] z-[5] h-[54%] will-change-transform"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 500"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="moraine-slope-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#141311" stopOpacity="0.88" />
              <stop offset="38%" stopColor="#0D0D0C" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#060807" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            d="M 0 140 L 140 168 L 285 215 L 440 258 L 590 296 L 730 326 L 870 302 L 1010 278 L 1140 245 L 1285 268 L 1440 250 L 1440 500 L 0 500 Z"
            fill="url(#moraine-slope-fill)"
          />
        </svg>
      </motion.div>

      {/* Deep Obsidian Valley Gradient + Subtle Architectural Film Grain */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-[56%] bg-gradient-to-t from-[#060807] via-[#060807]/80 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[7] brightness-200 mix-blend-screen opacity-20"
        aria-hidden="true"
      />

      {/* Top Spacer */}
      <div className="h-24 shrink-0" aria-hidden="true" />

      {/* LAYER 4 (z-[14]): Centered Lower-Third Typography Stack & 4 Square Action Tiles */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { y: copyScrollY, opacity: copyOpacity }
        }
        className="relative z-[14] mx-auto mt-auto flex w-full max-w-4xl flex-col items-center px-4 pb-7 pt-36 text-center min-[390px]:px-5 sm:px-6 sm:pb-14 sm:pt-52 lg:px-10 will-change-transform"
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { y: contentMouseY }}
          className="flex flex-col items-center"
        >
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-[11px] font-medium tracking-[0.28em] uppercase text-white/75"
          >
            Summit House
          </motion.p>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 text-[12px] font-normal tracking-[0.16em] uppercase text-white min-[390px]:text-[13px] sm:text-[17px] sm:tracking-[0.2em]"
          >
            Upcoming Season · Spring 2027
          </motion.p>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-white/80 sm:text-[12px]"
          >
            Private Teams · 1:1 Sherpa Ratio
          </motion.p>

          <motion.h1
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 font-sans text-[30px] font-light leading-[1.02] tracking-[0.04em] uppercase text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] min-[390px]:text-[34px] sm:text-[52px] sm:tracking-[0.06em] lg:text-[64px]"
          >
            Everest &amp; Himalaya
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3.5 max-w-xl text-[14px] font-normal leading-6 text-white/85 sm:text-[15.5px] sm:leading-relaxed"
          >
            An independent Kathmandu mountaineering house guiding Everest, all fourteen 8,000-metre peaks, and private Himalayan treks.
          </motion.p>

          {/* 4 Interactive Square Action Tiles Matching Reference Layout */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 flex items-center justify-center gap-3 sm:mt-6 sm:gap-2.5"
          >
            {HERO_ACTION_TILES.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-label={item.label}
                  className="group relative flex h-11 w-11 items-center justify-center rounded-[3px] border border-white/20 bg-black/10 text-white/90 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/[0.15] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-10 sm:w-10"
                >
                  <Icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                  <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap border border-white/15 bg-[#0A0D0C]/95 px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] uppercase text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

