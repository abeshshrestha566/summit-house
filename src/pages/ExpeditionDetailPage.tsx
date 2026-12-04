import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Backpack,
  BedDouble,
  CalendarDays,
  Check,
  Clock3,
  Compass,
  Gauge,
  HeartPulse,
  Maximize2,
  MessageCircle,
  Minus,
  Mountain,
  Plus,
  Route as RouteIcon,
  Tag,
  Users,
  Utensils,
} from 'lucide-react';
import { EXPEDITIONS, getExpeditionBySlug } from '../data/expeditions';
import { IMAGES } from '../data/images';
import { ExpeditionCard } from '../components/ExpeditionCard';
import { Lightbox, type LightboxItem } from '../components/Lightbox';
import { MediaImage } from '../components/MediaImage';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';

const DOSSIER_SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'route-map', label: 'Route' },
  { id: 'itinerary', label: 'Itinerary' },
  { id: 'team', label: 'Team' },
  { id: 'safety', label: 'Safety' },
  { id: 'equipment', label: 'Kit List' },
  { id: 'inclusions', label: 'Included' },
  { id: 'departures', label: 'Departures' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'faqs', label: 'FAQ' },
] as const;

/* ---------- Design tokens (glacier / Journal palette) ---------- */

const EYEBROW =
  'font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526C7D]';
const H2 =
  'mt-4 font-serif text-[32px] leading-[1.04] tracking-[-0.03em] text-[#142430] sm:text-[44px]';
const CARD =
  'rounded-[24px] border border-[#DCE5EA] bg-white shadow-[0_18px_50px_-40px_rgba(10,31,44,0.45)]';
const BTN_DARK =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#152B38] px-7 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2D4859] hover:shadow-[0_14px_30px_-18px_rgba(15,42,58,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2';
const BTN_LINE =
  'inline-flex min-h-11 items-center gap-2 rounded-full border border-[#C7D4DC] bg-white px-5 text-[13px] font-semibold text-[#29495D] transition-colors hover:border-[#29495D] hover:bg-[#29495D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2';

const pad = (n: number) => String(n).padStart(2, '0');

/* ---------- Layout helpers ---------- */

function Section({
  id,
  tone,
  plain,
  children,
}: {
  id: string;
  tone: 'white' | 'mist';
  plain?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-[132px] ${tone === 'white' ? 'bg-white' : 'bg-[#F4F7F9]'}`}
    >
      <div className="mx-auto max-w-[1360px] px-4 py-14 min-[390px]:px-5 sm:px-6 sm:py-20 lg:px-10 lg:py-28">
        {plain ? children : <Reveal>{children}</Reveal>}
      </div>
    </section>
  );
}

function SectionHeader({
  index,
  eyebrow,
  title,
  intro,
  children,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3">
          <span className="grid h-8 min-w-8 place-items-center rounded-full bg-[#E3ECF1] px-2 font-mono text-[11px] font-semibold text-[#29495D]">
            {index}
          </span>
          <p className={EYEBROW}>{eyebrow}</p>
        </div>
        <h2 className={H2}>{title}</h2>
        {intro && <p className="mt-4 max-w-xl text-[16px] leading-8 text-[#5F6F79]">{intro}</p>}
      </div>
      {children}
    </div>
  );
}

/* ---------- ROUTE PROGRESS (sticky visual + scroll-spy timeline) ---------- */

type ImageKey = keyof typeof IMAGES;

interface RouteStage {
  day: string;
  title: string;
  altitude: string;
  description: string;
}

function RouteProgress({
  stages,
  images,
  peakName,
  region,
}: {
  stages: RouteStage[];
  images: ImageKey[];
  peakName: string;
  region: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    setActive(0);
    const nodes = listRef.current?.querySelectorAll<HTMLElement>('[data-stage]');
    if (!nodes?.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(Number((en.target as HTMLElement).dataset.stage));
        });
      },
      { rootMargin: '-42% 0px -48% 0px' }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [stages]);

  if (!stages.length) return null;

  const pct = ((active + 1) / stages.length) * 100;
  const imageKey = images.length ? images[active % images.length] : undefined;
  const asset = imageKey ? IMAGES[imageKey] : undefined;
  const current = stages[active] ?? stages[0];

  const jumpTo = (i: number) => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-stage="${i}"]`);
    el?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'center' });
  };

  return (
    <div>
      <SectionHeader
        index="02"
        eyebrow="Route & Camps"
        title={<>The route · {peakName}</>}
        intro={`Follow the ascent stage by stage through ${region}. Scroll the timeline and the mountain record follows you.`}
      >
        <p className="inline-flex items-center gap-2 self-start rounded-full border border-[#DCE5EA] bg-[#F4F7F9] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#526C7D] lg:self-auto">
          <RouteIcon className="h-4 w-4" aria-hidden="true" />
          {stages.length} stages
        </p>
      </SectionHeader>

      {/* Stage chips */}
      <div
        role="group"
        aria-label="Jump to route stage"
        className="mt-10 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]"
      >
        {stages.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={`${s.day}-${i}`}
              type="button"
              onClick={() => jumpTo(i)}
              aria-pressed={selected}
              className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[13px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 ${
                selected
                  ? 'border-[#152B38] bg-[#152B38] text-white'
                  : 'border-[#DCE5EA] bg-white text-[#52616A] hover:border-[#8295A1]'
              }`}
            >
              {s.day}
              <span className={`font-mono text-[10px] ${selected ? 'text-white/60' : 'text-[#83929B]'}`}>
                {pad(i + 1)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile progress strip */}
      <div className="sticky top-[130px] z-20 mt-5 rounded-2xl border border-[#DCE5EA] bg-white/95 px-4 py-3 shadow-[0_10px_28px_-22px_rgba(15,42,58,0.5)] backdrop-blur-xl sm:mt-6 sm:rounded-full sm:px-5 lg:hidden">
        <div className="flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#697983]">
          <span>
            Stage {pad(active + 1)} / {pad(stages.length)}
          </span>
          <span className="tabular-nums text-[#142430]">{current.altitude}</span>
        </div>
        <div className="mt-2 h-[3px] w-full rounded-full bg-[#E3ECF1]">
          <div
            className="h-[3px] rounded-full bg-[#29495D] transition-[width] duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
        {/* STICKY VISUAL */}
        <div className="hidden self-start lg:sticky lg:top-[150px] lg:block">
          <div className="relative h-[66svh] min-h-[480px] overflow-hidden rounded-[28px] bg-[#142630] shadow-[0_34px_80px_-40px_rgba(10,31,44,0.65)]">
            <AnimatePresence mode="sync">
              {asset && (
                <motion.img
                  key={imageKey}
                  src={asset.src}
                  alt={asset.alt}
                  referrerPolicy="no-referrer"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/90 via-[#07131B]/10 to-[#0B2434]/20" />

            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-6">
              <span className="rounded-full border border-white/30 bg-[#102430]/45 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                Stage {pad(active + 1)} / {pad(stages.length)}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/75">
                {current.day}
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8E4EB]">
                    Current elevation
                  </p>
                  <p className="mt-2 font-serif text-[48px] leading-none tabular-nums text-white">
                    {current.altitude}
                  </p>
                  <p className="mt-3 line-clamp-2 max-w-sm font-serif text-[22px] leading-[1.15] text-white/90">
                    {current.title}
                  </p>
                </motion.div>
              </AnimatePresence>
              <div className="mt-6 h-[3px] w-full rounded-full bg-white/25">
                <div
                  className="h-[3px] rounded-full bg-white transition-[width] duration-700"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* TIMELINE */}
        <ol ref={listRef} className="relative border-l border-[#D3DFE6] pl-5 min-[390px]:pl-7 lg:pl-10">
          {stages.map((s, i) => {
            const reached = i <= active;
            const isCurrent = i === active;
            return (
              <li key={`${s.day}-${i}`} data-stage={i} className="relative pb-5 last:pb-0">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[26px] top-7 h-3 w-3 rounded-full border-2 transition-colors duration-500 min-[390px]:-left-[34px] lg:-left-[47px] ${
                    reached ? 'border-[#29495D] bg-[#29495D]' : 'border-[#B9C8D1] bg-white'
                  } ${isCurrent ? 'ring-4 ring-[#607E91]/20' : ''}`}
                />
                <div
                  className={`rounded-[18px] border p-4 transition-all duration-500 min-[390px]:p-5 sm:rounded-[24px] sm:p-6 ${
                    isCurrent
                      ? 'border-[#B7C7D1] bg-white shadow-[0_26px_60px_-38px_rgba(10,31,44,0.5)]'
                      : 'border-[#E3ECF1] bg-white/60'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.17em] text-[#526C7D]">
                      {pad(i + 1)} · {s.day}
                    </p>
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[11px] tabular-nums transition-colors duration-500 ${
                        isCurrent ? 'bg-[#152B38] text-white' : 'bg-[#EEF3F6] text-[#697983]'
                      }`}
                    >
                      {s.altitude}
                    </span>
                  </div>
                  <h3
                    className={`mt-3 font-serif text-[24px] leading-[1.12] tracking-[-0.015em] transition-colors duration-500 sm:text-[26px] ${
                      isCurrent ? 'text-[#142430]' : 'text-[#142430]/50'
                    }`}
                  >
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-7 text-[#697983]">
                    {s.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/* ---------- PAGE ---------- */

export function ExpeditionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const expedition = getExpeditionBySlug(slug ?? '');
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const [activeSection, setActiveSection] = useState<string>('overview');
  const [openSteps, setOpenSteps] = useState<number[]>([0]);
  const [activeGearTab, setActiveGearTab] = useState(0);
  const [packed, setPacked] = useState<Record<string, boolean>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const { scrollYProgress: pageScrollProgress } = useScroll();
  const readingProgress = useSpring(pageScrollProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(heroScrollProgress, [0, 1], ['0%', '18%']);
  const heroBgScale = useTransform(heroScrollProgress, [0, 1], [1.03, 1.12]);
  const heroTextY = useTransform(heroScrollProgress, [0, 1], [0, -40]);
  const heroTextOpacity = useTransform(heroScrollProgress, [0, 0.85], [1, 0]);

  useEffect(() => {
    setActiveGearTab(0);
    setPacked({});
    setOpenSteps([0]);
    setOpenFaqIdx(0);
    setActiveSection('overview');
  }, [slug]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    DOSSIER_SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(sec.id);
          });
        },
        { rootMargin: '-28% 0px -56% 0px', threshold: 0.02 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [slug]);

  // Keep the active nav pill centred inside the scrolling rail
  useEffect(() => {
    const rail = navRef.current;
    const el = rail?.querySelector<HTMLElement>(`[data-nav="${activeSection}"]`);
    if (!rail || !el) return;
    rail.scrollTo({
      left: el.offsetLeft - rail.clientWidth / 2 + el.clientWidth / 2,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  }, [activeSection, shouldReduceMotion]);

  if (!expedition) {
    return (
      <div className="mx-auto max-w-[1360px] px-6 py-28 text-center lg:px-10">
        <p className={EYEBROW}>404 · Route Not Found</p>
        <h1 className="mt-3 font-serif text-[42px] text-[#142430]">Expedition Dossier Not Found</h1>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-7 text-[#697983]">
          The requested mountain or trekking route could not be located in our catalogue.
        </p>
        <Link to="/expeditions" className={`${BTN_DARK} mt-8`}>
          <span>Browse All Expeditions</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  const heroAsset = IMAGES[expedition.image];
  const isFramedHero = 'cropFramed' in heroAsset && Boolean(heroAsset.cropFramed);
  const lightboxItems: LightboxItem[] = expedition.gallery.map((key) => ({
    image: key,
    title: expedition.name,
    caption: IMAGES[key].caption,
  }));

  const related = EXPEDITIONS.filter(
    (e) => e.slug !== expedition.slug && e.primaryCategory === expedition.primaryCategory
  ).slice(0, 3);

  const whatsappText = encodeURIComponent(
    `Hello Summit House Kathmandu, I would like to enquire about the ${expedition.name} (${expedition.elevationDisplay}) dossier.`
  );

  const isHighAltitudeClimb =
    expedition.primaryCategory === '8000m' ||
    expedition.primaryCategory === '7000m' ||
    expedition.primaryCategory === 'seven-summits';

  const quickFacts: [string, string][] = [
    ['Location', `${expedition.location} · ${expedition.region}`],
    ['Duration', expedition.durationDisplay],
    ['Primary window', expedition.bestSeason],
    ['Technical grade', expedition.difficulty],
    ['Team ratio', expedition.teamRatio],
    ['Tariff', 'Enquiry only'],
  ];

  const metrics = [
    { icon: Mountain, label: 'Summit altitude', value: expedition.elevationDisplay, big: true },
    { icon: Clock3, label: 'Duration', value: expedition.durationDisplay, big: true },
    { icon: Gauge, label: 'Technical grade', value: expedition.difficulty, big: false },
    { icon: CalendarDays, label: 'Primary window', value: expedition.bestSeason, big: false },
    { icon: Tag, label: 'Dossier tariff', value: 'Enquiry only', big: false },
  ];

  const safetyCards = [
    { icon: Activity, title: 'Acclimatization Schedule', body: expedition.acclimatization },
    { icon: HeartPulse, title: 'Safety & Medical Support', body: expedition.safetyAndMedical },
    { icon: BedDouble, title: 'Accommodation Standards', body: expedition.accommodation },
    { icon: Utensils, title: 'Meals & Mountain Logistics', body: expedition.mealsAndLogistics },
  ];

  const gearGroup = expedition.equipmentCategories[activeGearTab];
  const totalGear = expedition.equipmentCategories.reduce((n, g) => n + g.items.length, 0);
  const packedCount = Object.values(packed).filter(Boolean).length;
  const gearPct = totalGear ? (packedCount / totalGear) * 100 : 0;
  const gearKey = (category: string, item: string) => `${category}::${item}`;

  const allStepsOpen = openSteps.length === expedition.itinerary.length;
  const toggleStep = (i: number) =>
    setOpenSteps((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  return (
    <div className="expedition-detail-page bg-[#F4F7F9] pb-24 text-[#142430] lg:pb-0">
      {/* 1. CINEMATIC EXPEDITION HERO — unchanged */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#101413] text-white sm:min-h-[82svh] lg:min-h-[86svh]"
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { y: heroBgY, scale: heroBgScale }}
          className="pointer-events-none absolute -inset-y-8 inset-x-0 z-[1] will-change-transform"
          aria-hidden="true"
        >
          <motion.img
            src={heroAsset.src}
            alt={heroAsset.alt}
            referrerPolicy="no-referrer"
            initial={
              shouldReduceMotion
                ? { scale: isFramedHero ? 1.16 : 1, opacity: 1 }
                : { scale: isFramedHero ? 1.22 : 1.07, opacity: 0.72 }
            }
            animate={{ scale: isFramedHero ? 1.16 : 1, opacity: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1.45,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="h-full w-full object-cover object-[58%_center] sm:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#09131D]/40 via-transparent to-[#101413]/10" />
          <div className="absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-[#101413]/90 via-[#101413]/48 to-transparent" />
        </motion.div>

        <motion.div
          style={shouldReduceMotion ? undefined : { y: heroTextY, opacity: heroTextOpacity }}
          className="relative z-[14] mx-auto flex min-h-[100svh] w-full max-w-[1360px] flex-col items-center justify-end px-4 pb-8 pt-28 text-center min-[390px]:px-5 min-[390px]:pb-10 sm:min-h-[82svh] sm:px-6 sm:pb-14 lg:min-h-[86svh] lg:px-10 lg:pb-16 will-change-transform"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex w-full max-w-5xl flex-col items-center"
          >
            <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-[9px] font-medium tracking-[0.18em] uppercase text-white/85 sm:text-[10px] sm:tracking-[0.22em]">
              <span className="h-px w-7 bg-[#B5A58B]" aria-hidden="true" />
              {expedition.primaryCategory === '8000m'
                ? '8000M Expeditions'
                : expedition.primaryCategory === 'seven-summits'
                  ? 'Seven Summits'
                  : expedition.primaryCategory === 'trekking'
                    ? 'Himalayan Trekking'
                    : 'Technical Peaks'}{' '}
              · {expedition.location} · {expedition.region}
            </p>
            <motion.h1
              initial={shouldReduceMotion ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 28, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, delay: shouldReduceMotion ? 0 : 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-4xl font-serif text-[clamp(2.35rem,11vw,3.25rem)] font-normal leading-[0.98] tracking-[-0.035em] text-balance text-white drop-shadow-[0_3px_20px_rgba(0,0,0,0.28)] sm:mt-5 sm:text-[clamp(3.25rem,5.4vw,5.25rem)]"
            >
              {expedition.name}
            </motion.h1>
            <p className="mt-3.5 font-serif text-[19px] leading-snug text-white/95 sm:text-[23px]">
              {expedition.subtitle}
            </p>
            <motion.p
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 max-w-xl text-[13px] leading-relaxed text-white/80 sm:text-[14px]"
            >
              {expedition.heroIntro}
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.46, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 grid w-full max-w-md grid-cols-1 gap-2.5 min-[390px]:grid-cols-2 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-3"
            >
              <Link
                to={`/enquire?expedition=${expedition.slug}`}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-[12px] font-semibold text-[#171A18] shadow-[0_12px_36px_-18px_rgba(0,0,0,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#E8E8E8] min-[390px]:px-5 sm:gap-3 sm:px-6 sm:py-3.5 sm:text-[13px]"
              >
                <span>Enquire For This Expedition</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#route-map"
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-white/50 bg-white/[0.06] px-4 py-3 text-[12px] font-medium text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/15 min-[390px]:px-5 sm:px-6 sm:py-3.5 sm:text-[13px]"
              >
                <span>Inspect Route &amp; Itinerary</span>
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. KEY METRICS — positioned fully below the hero */}
      <div className="relative z-20 mx-auto max-w-[1360px] px-3 py-5 min-[390px]:px-4 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-[#DCE5EA] bg-[#DCE5EA] shadow-[0_34px_80px_-48px_rgba(10,31,44,0.6)] min-[390px]:grid-cols-2 sm:grid-cols-3 sm:rounded-[28px] lg:grid-cols-5">
          {metrics.map(({ icon: Icon, label, value, big }, i) => (
            <div
              key={label}
              className={`flex items-center gap-3.5 bg-white p-4 min-[390px]:items-start sm:p-5 lg:p-6 ${i === 4 ? 'min-[390px]:col-span-2 sm:col-span-1' : ''}`}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#EAF1F5] text-[#29495D]">
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71818B]">
                  {label}
                </p>
                <p
                  className={
                    big
                      ? 'mt-1.5 font-serif text-[24px] leading-none tabular-nums text-[#142430]'
                      : 'mt-1.5 text-[14px] font-semibold leading-snug text-[#142430]'
                  }
                >
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. STICKY PILL SUB-NAV */}
      <nav
        aria-label="Expedition dossier sections"
        className="sticky top-[74px] z-30 mt-3 border-b border-t border-[#DCE5EA] bg-white/90 backdrop-blur-xl sm:mt-10 sm:border-t-0"
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-10">
          <div
            ref={navRef}
            className="relative flex items-center gap-1 overflow-x-auto [scrollbar-width:none]"
          >
            {DOSSIER_SECTIONS.map((sec) => {
              const isSelected = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  data-nav={sec.id}
                  href={`#${sec.id}`}
                  onClick={() => setActiveSection(sec.id)}
                  className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                    isSelected ? 'text-white' : 'text-[#52616A] hover:text-[#142430]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="dossier-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#152B38]"
                    />
                  )}
                  <span className="relative z-10">{sec.label}</span>
                </a>
              );
            })}
          </div>

          <Link
            to={`/enquire?expedition=${expedition.slug}`}
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#C7D4DC] px-5 py-2 text-[13px] font-semibold text-[#29495D] transition-colors hover:border-[#29495D] hover:bg-[#29495D] hover:text-white lg:inline-flex"
          >
            <span>Enquire</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
        <motion.div
          style={shouldReduceMotion ? undefined : { scaleX: readingProgress }}
          className="h-[2px] w-full origin-left bg-[#29495D]"
          aria-hidden="true"
        />
      </nav>

      {/* 01. OVERVIEW + QUICK FACTS */}
      <Section id="overview" tone="mist">
        <div className="grid gap-9 sm:gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-8 min-w-8 place-items-center rounded-full bg-[#E3ECF1] px-2 font-mono text-[11px] font-semibold text-[#29495D]">
                01
              </span>
              <p className={EYEBROW}>Overview</p>
            </div>
            <h2 className={H2}>Expedition overview</h2>

            <div className="mt-8 space-y-6">
              {expedition.overview.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'font-serif text-[22px] leading-[1.5] tracking-[-0.01em] text-[#29495D] sm:text-[24px]'
                      : 'text-[16px] leading-8 text-[#5F6F79]'
                  }
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-start gap-2 border-b border-[#DCE5EA] pb-4 min-[390px]:flex-row min-[390px]:items-center min-[390px]:justify-between sm:mt-14">
              <h3 className="font-serif text-[24px] text-[#142430] sm:text-[26px]">Key highlights</h3>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#71818B]">
                {pad(expedition.highlights.length)} distinctions
              </span>
            </div>
            <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {expedition.highlights.map((item, i) => (
                <li
                  key={item}
                  className="group flex gap-4 rounded-[22px] border border-[#DCE5EA] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#B7C7D1] hover:shadow-[0_22px_50px_-38px_rgba(10,31,44,0.5)]"
                >
                  <span className="font-serif text-[28px] leading-none text-[#B9C8D1] transition-colors group-hover:text-[#29495D]">
                    {pad(i + 1)}
                  </span>
                  <span className="pt-1 text-[14px] leading-6 text-[#172A36]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick facts */}
          <aside className="self-start lg:sticky lg:top-[150px]">
            <div className="overflow-hidden rounded-[28px] border border-[#DCE5EA] bg-white shadow-[0_30px_70px_-46px_rgba(10,31,44,0.55)]">
              <div className="relative bg-[#152B38] p-5 text-white min-[390px]:p-6 sm:p-7">
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,rgba(143,176,196,0.35),transparent_55%)]"
                  aria-hidden="true"
                />
                <p className="relative font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B9CFDB]">
                  Quick facts
                </p>
                <h3 className="relative mt-2 font-serif text-[30px] leading-tight">{expedition.name}</h3>
                <p className="relative mt-1 font-mono text-[13px] tabular-nums text-white/70">
                  {expedition.elevationDisplay} · {expedition.durationDisplay}
                </p>
              </div>
              <div className="p-5 min-[390px]:p-6 sm:p-7">
                <dl className="divide-y divide-[#E3ECF1]">
                  {quickFacts.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-3 text-[13px] sm:gap-6">
                      <dt className="text-[#697983]">{k}</dt>
                      <dd className="max-w-[190px] text-right font-medium text-[#172A36]">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 space-y-3">
                  <Link to={`/enquire?expedition=${expedition.slug}`} className={`${BTN_DARK} w-full`}>
                    <span>Enquire now</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={`https://wa.me/9779800000000?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${BTN_LINE} w-full justify-center`}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp operations desk</span>
                  </a>
                </div>
                <div className="mt-5 flex flex-col items-start gap-2 border-t border-[#E3ECF1] pt-4 text-[12px] font-semibold text-[#29495D] min-[390px]:flex-row min-[390px]:items-center min-[390px]:justify-between">
                  <Link to="/training" className="transition-colors hover:text-[#142430]">Readiness &amp; gear</Link>
                  <Link to="/faq" className="transition-colors hover:text-[#142430]">Expedition FAQs</Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {/* 02. ROUTE PROGRESS (built in) */}
      <Section id="route-map" tone="white" plain>
        <RouteProgress
          stages={expedition.itinerary}
          images={expedition.gallery}
          peakName={expedition.name}
          region={expedition.region}
        />
      </Section>

      {/* 03. ITINERARY */}
      <Section id="itinerary" tone="mist">
        <SectionHeader
          index="03"
          eyebrow="Schedule"
          title="Day by day"
          intro="Open any stage for the full briefing. Expand everything if you prefer to read it as one document."
        >
          <button
            type="button"
            onClick={() =>
              setOpenSteps(allStepsOpen ? [] : expedition.itinerary.map((_, i) => i))
            }
            className={`${BTN_LINE} self-start lg:self-auto`}
          >
            {allStepsOpen ? <Minus className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
            <span>{allStepsOpen ? 'Collapse all' : 'Expand all'}</span>
          </button>
        </SectionHeader>

        <div className="mt-12 divide-y divide-[#E3ECF1] overflow-hidden rounded-[28px] border border-[#DCE5EA] bg-white shadow-[0_24px_60px_-46px_rgba(10,31,44,0.45)]">
          {expedition.itinerary.map((step, index) => {
            const isOpen = openSteps.includes(index);
            return (
              <div key={step.day} className={`transition-colors duration-300 ${isOpen ? 'bg-[#F9FBFC]' : 'bg-white'}`}>
                <button
                  type="button"
                  onClick={() => toggleStep(index)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center gap-3 p-4 text-left transition-colors hover:bg-[#F4F7F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#607E91] min-[390px]:gap-4 min-[390px]:p-5 sm:gap-7 sm:p-7"
                >
                  <span
                    className={`w-12 shrink-0 font-serif text-[34px] leading-none transition-colors sm:w-16 sm:text-[42px] ${
                      isOpen ? 'text-[#29495D]' : 'text-[#C3D1D9]'
                    }`}
                  >
                    {pad(index + 1)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#526C7D]">
                      {step.day}
                    </span>
                    <span className="mt-1 block font-serif text-[21px] leading-snug text-[#142430] sm:text-[25px]">
                      {step.title}
                    </span>
                  </span>
                  <span className="hidden rounded-full bg-[#EEF3F6] px-3.5 py-1.5 font-mono text-[12px] tabular-nums text-[#526C7D] sm:block">
                    {step.altitude}
                  </span>
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? 'border-[#152B38] bg-[#152B38] text-white'
                        : 'border-[#C7D4DC] text-[#29495D]'
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-7 sm:px-7 md:pl-[calc(4rem+1.75rem+1.75rem)] md:pr-12">
                        <div className="max-w-3xl border-l-2 border-[#C7D4DC] pl-5 sm:pl-6">
                          <p className="text-[15px] leading-7 text-[#5F6F79] sm:text-[16px] sm:leading-8">{step.description}</p>
                          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#EEF3F6] px-4 py-1.5 font-mono text-[12px] tabular-nums text-[#29495D] sm:hidden">
                            <Mountain className="h-3.5 w-3.5" aria-hidden="true" />
                            {step.altitude}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Section>

      {/* 04. TEAM */}
      <Section id="team" tone="white">
        <SectionHeader
          index="04"
          eyebrow="Expedition leadership"
          title={<>Your team on {expedition.name}</>}
        >
          <Link to="/team" className={`${BTN_LINE} self-start lg:self-auto`}>
            <Users className="h-4 w-4" aria-hidden="true" />
            <span>Meet the expedition team</span>
          </Link>
        </SectionHeader>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            { icon: Users, tag: 'Team & ratio', title: 'Expedition team & ratio', body: expedition.teamRatio },
            { icon: Compass, tag: 'Who it is for', title: 'Required experience & fitness', body: expedition.requiredExperience },
          ].map(({ icon: Icon, tag, title, body }) => (
            <div key={title} className={`${CARD} bg-[#F9FBFC] p-5 min-[390px]:p-6 sm:p-8`}>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#E3ECF1] text-[#29495D]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className={`${EYEBROW} mt-6`}>{tag}</p>
              <h3 className="mt-2 font-serif text-[26px] leading-tight text-[#142430]">{title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-[#5F6F79]">{body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 05. SAFETY SYSTEMS */}
      <Section id="safety" tone="mist" plain>
        <Reveal className="mb-12">
          <SectionHeader
            index="05"
            eyebrow="Safety systems"
            title="The summit is optional. Returning safely is not."
            intro="Four expedition-specific operating standards connecting acclimatisation, medical support, camp infrastructure, and mountain logistics."
          />
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="rounded-[24px] border border-[#D6E0E6] bg-white p-3 shadow-[0_20px_65px_-45px_rgba(10,31,44,0.4)]">
              <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-[#142630]">
                <img
                  src={heroAsset.src}
                  alt={`${expedition.name} safety and route operations`}
                  loading="lazy"
                  className="h-full w-full object-cover object-center saturate-[0.85] contrast-[1.04] brightness-90 transition-transform duration-700 group-hover:scale-[1.025]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/78 via-transparent to-[#07131B]/20" aria-hidden="true" />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-5 sm:p-6">
                  <span className="rounded-full border border-white/30 bg-[#102430]/45 px-4 py-2 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-white backdrop-blur-md">Route safety</span>
                  <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-white/75">{expedition.elevationDisplay}</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-white/68">Expedition operating plan</p>
                  <h3 className="mt-3 font-serif text-[30px] leading-[1.06] tracking-[-0.02em]">{expedition.name}</h3>
                  <p className="mt-4 border-t border-white/25 pt-4 text-[14px] leading-6 text-white/72">Safety decisions remain connected to the route, weather window, team condition, and live guidance from Kathmandu.</p>
                </div>
              </div>
              <p className="mt-3 px-1.5 pb-1 font-mono text-[10px] tracking-[0.16em] uppercase text-[#71818B]">Expedition-specific mountain systems</p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[22px] border border-[#D6E0E6] bg-[#D6E0E6] shadow-[0_14px_42px_-36px_rgba(10,31,44,0.38)] sm:grid-cols-2">
              {safetyCards.map(({ icon: Icon, title, body }) => (
                <article key={title} className="group bg-white p-6 transition-colors hover:bg-[#EAF0F4] sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C7D4DC] bg-[#F4F7F9] text-[#29495D] transition-colors group-hover:border-[#29495D] group-hover:bg-[#29495D] group-hover:text-white">
                      <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <p className="font-mono text-[11px] font-semibold tracking-[0.15em] uppercase text-[#526C7D]">Expedition protocol</p>
                  </div>
                  <h3 className="mt-4 font-serif text-[24px] leading-[1.12] tracking-[-0.015em] text-[#15212A]">{title}</h3>
                  <p className="mt-3 text-[14px] leading-7 text-[#697983]">{body}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 06. KIT LIST — interactive checklist */}
      <Section id="equipment" tone="white">
        <SectionHeader
          index="06"
          eyebrow="Kit specification"
          title="Equipment & packing list"
          intro="Tick items off as you pack. Your progress lives on this page only, so it resets when you leave."
        >
          <Link to="/training" className={`${BTN_LINE} self-start lg:self-auto`}>
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Pre-climb training guide</span>
          </Link>
        </SectionHeader>

        <div className="mt-12 grid gap-6 lg:grid-cols-[300px_1fr]">
          {/* Category rail */}
          <div className="self-start rounded-[24px] border border-[#DCE5EA] bg-[#F4F7F9] p-4 lg:sticky lg:top-[150px]">
            <div className="px-2 pb-4 pt-2">
              <div className="flex items-baseline justify-between">
                <p className={EYEBROW}>Packed</p>
                <p className="font-mono text-[12px] tabular-nums text-[#29495D]">
                  {packedCount} / {totalGear}
                </p>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#DCE5EA]">
                <div
                  className="h-full rounded-full bg-[#29495D] transition-[width] duration-500"
                  style={{ width: `${gearPct}%` }}
                />
              </div>
            </div>
            <div
              role="tablist"
              aria-label="Equipment categories"
              className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-col lg:overflow-visible"
            >
              {expedition.equipmentCategories.map((group, idx) => {
                const isActive = activeGearTab === idx;
                const done = group.items.filter((it) => packed[gearKey(group.category, it)]).length;
                return (
                  <button
                    key={group.category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveGearTab(idx)}
                    className={`flex shrink-0 items-center justify-between gap-4 rounded-2xl px-4 py-3 text-left text-[14px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 ${
                      isActive
                        ? 'bg-[#152B38] text-white shadow-[0_14px_30px_-20px_rgba(15,42,58,0.7)]'
                        : 'bg-white text-[#52616A] hover:bg-[#E9F0F4]'
                    }`}
                  >
                    <span className="whitespace-nowrap">{group.category}</span>
                    <span className={`font-mono text-[11px] tabular-nums ${isActive ? 'text-white/65' : 'text-[#83929B]'}`}>
                      {done}/{group.items.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Checklist */}
          <div className="rounded-[24px] border border-[#DCE5EA] bg-white p-6 shadow-[0_18px_50px_-40px_rgba(10,31,44,0.45)] sm:p-8">
            {gearGroup && (
              <>
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E3ECF1] pb-5">
                  <div>
                    <p className={EYEBROW}>
                      <Backpack className="mr-2 inline h-4 w-4 align-[-3px]" aria-hidden="true" />
                      Category
                    </p>
                    <h3 className="mt-2 font-serif text-[30px] leading-tight text-[#142430]">{gearGroup.category}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setPacked((prev) => {
                        const next = { ...prev };
                        const allDone = gearGroup.items.every((it) => prev[gearKey(gearGroup.category, it)]);
                        gearGroup.items.forEach((it) => {
                          next[gearKey(gearGroup.category, it)] = !allDone;
                        });
                        return next;
                      })
                    }
                    className="text-[13px] font-semibold text-[#29495D] underline-offset-4 transition-colors hover:text-[#142430] hover:underline"
                  >
                    {gearGroup.items.every((it) => packed[gearKey(gearGroup.category, it)])
                      ? 'Clear category'
                      : 'Mark all packed'}
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.ul
                    key={gearGroup.category}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-6 grid gap-3 sm:grid-cols-2"
                  >
                    {gearGroup.items.map((item) => {
                      const k = gearKey(gearGroup.category, item);
                      const checked = Boolean(packed[k]);
                      return (
                        <li key={item}>
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            onClick={() => setPacked((prev) => ({ ...prev, [k]: !prev[k] }))}
                            className={`flex w-full items-start gap-3.5 rounded-2xl border px-4 py-3.5 text-left text-[14px] leading-6 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 ${
                              checked
                                ? 'border-[#B7C7D1] bg-[#EEF4F7] text-[#52616A]'
                                : 'border-[#E3ECF1] bg-white text-[#172A36] hover:border-[#B7C7D1]'
                            }`}
                          >
                            <span
                              className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors ${
                                checked ? 'border-[#29495D] bg-[#29495D] text-white' : 'border-[#B9C8D1] bg-white'
                              }`}
                              aria-hidden="true"
                            >
                              {checked && <Check className="h-3 w-3" />}
                            </span>
                            <span className={checked ? 'line-through decoration-[#8FA6B4]/70' : ''}>{item}</span>
                          </button>
                        </li>
                      );
                    })}
                  </motion.ul>
                </AnimatePresence>
              </>
            )}
          </div>
        </div>
      </Section>

      {/* 07. INCLUDED / NOT INCLUDED */}
      <Section id="inclusions" tone="mist">
        <SectionHeader
          index="07"
          eyebrow="Dossier scope"
          title="What is included & excluded"
          intro="A clear line between what we arrange for you and what you cover yourself."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className={`${CARD} overflow-hidden`}>
            <div className="flex items-center justify-between bg-[#E9F1F5] px-5 py-4 sm:px-7 sm:py-5">
              <h3 className="font-serif text-[24px] text-[#142430]">Included</h3>
              <span className="rounded-full bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#29495D]">
                {pad(expedition.included.length)}
              </span>
            </div>
            <ul className="divide-y divide-[#E3ECF1] px-5 sm:px-7">
              {expedition.included.map((inc) => (
                <li key={inc} className="flex items-start gap-3.5 py-4 text-[14px] leading-6 text-[#4F606A]">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#29495D] text-white">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${CARD} overflow-hidden`}>
            <div className="flex items-center justify-between bg-[#F1F3F4] px-5 py-4 sm:px-7 sm:py-5">
              <h3 className="font-serif text-[24px] text-[#142430]">Not included</h3>
              <span className="rounded-full bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#71818B]">
                {pad(expedition.excluded.length)}
              </span>
            </div>
            <ul className="divide-y divide-[#E3ECF1] px-5 sm:px-7">
              {expedition.excluded.map((exc) => (
                <li key={exc} className="flex items-start gap-3.5 py-4 text-[14px] leading-6 text-[#4F606A]">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-[#C7D4DC] text-[#83929B]">
                    <Minus className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>{exc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 08. DEPARTURES */}
      <Section id="departures" tone="white">
        <SectionHeader
          index="08"
          eyebrow="Scheduling & tariffs"
          title="Departure windows & booking"
          intro="Permit fees, oxygen cylinder allocations, and private helicopter transfers vary by group size and season. Exact quotations are issued in a personalised Kathmandu operations dossier upon enquiry."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {expedition.departureWindows.map((win) => (
            <div
              key={win.season}
              className="group flex flex-col rounded-[20px] border border-[#DCE5EA] bg-[#F9FBFC] p-5 transition-all hover:-translate-y-1 hover:border-[#B7C7D1] hover:bg-white hover:shadow-[0_30px_70px_-44px_rgba(10,31,44,0.55)] sm:rounded-[24px] sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#E3ECF1] text-[#29495D]">
                  <CalendarDays className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-[#C7D4DC] bg-white px-3 py-1 text-[12px] font-semibold text-[#29495D]">
                  {win.status}
                </span>
              </div>
              <p className="mt-6 font-serif text-[28px] leading-tight text-[#142430]">{win.season}</p>
              <p className="mt-2 text-[14px] text-[#697983]">{win.dates}</p>
              <Link
                to={`/enquire?expedition=${expedition.slug}`}
                className="mt-8 inline-flex items-center justify-between gap-3 border-t border-[#DCE5EA] pt-5 text-[13px] font-semibold text-[#29495D] transition-colors group-hover:text-[#142430]"
              >
                <span>Request dates</span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-[#C7D4DC] transition-all group-hover:border-[#152B38] group-hover:bg-[#152B38] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* 09. GALLERY — bento */}
      <Section id="gallery" tone="mist">
        <SectionHeader
          index="09"
          eyebrow="Visual field record"
          title="Expedition photography"
          intro="Tap any frame to open it full screen."
        />
        <div className="mt-8 grid grid-cols-1 gap-3 min-[390px]:grid-cols-2 sm:mt-12 sm:gap-4 lg:grid-cols-4">
          {expedition.gallery.map((imgKey, idx) => {
            const isLead = idx === 0;
            return (
              <button
                key={`${imgKey}-${idx}`}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Open photo: ${IMAGES[imgKey].caption}`}
                className={`group relative block cursor-pointer overflow-hidden rounded-[22px] bg-[#142630] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 ${
                  isLead ? 'col-span-2 lg:row-span-2' : ''
                }`}
              >
                <MediaImage
                  imageKey={imgKey}
                  aspectClassName={isLead ? 'aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px]' : 'aspect-[4/3]'}
                  className="transition-transform duration-700 group-hover:[&_img]:scale-[1.05]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 opacity-0 transition-all duration-500 group-hover:opacity-100 sm:p-5">
                  <p className="line-clamp-2 font-serif text-[15px] italic leading-snug text-white">
                    {IMAGES[imgKey].caption}
                  </p>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/90 text-[#152B38]">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </Section>

      {/* 10. FAQ */}
      <Section id="faqs" tone="white">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
          <div className="self-start lg:sticky lg:top-[150px]">
            <div className="flex items-center gap-3">
              <span className="grid h-8 min-w-8 place-items-center rounded-full bg-[#E3ECF1] px-2 font-mono text-[11px] font-semibold text-[#29495D]">
                10
              </span>
              <p className={EYEBROW}>Questions</p>
            </div>
            <h2 className={H2}>Before you commit</h2>
            <p className="mt-4 max-w-sm text-[16px] leading-8 text-[#5F6F79]">
              Straight answers about {expedition.name}. Anything else, our Kathmandu desk is a message away.
            </p>
            <div className="mt-8 rounded-[24px] border border-[#DCE5EA] bg-[#F4F7F9] p-6">
              <p className="font-serif text-[22px] text-[#142430]">Still deciding?</p>
              <p className="mt-2 text-[14px] leading-6 text-[#697983]">
                Talk to an expedition leader about experience, season and ambition.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to={`/enquire?expedition=${expedition.slug}`} className={BTN_DARK}>
                  <span>Enquire</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`https://wa.me/9779800000000?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={BTN_LINE}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {expedition.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-[22px] border transition-all duration-300 ${
                    isOpen
                      ? 'border-[#B7C7D1] bg-white shadow-[0_24px_56px_-40px_rgba(10,31,44,0.5)]'
                      : 'border-[#DCE5EA] bg-[#F9FBFC] hover:border-[#B7C7D1]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center gap-5 p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#607E91] sm:p-6"
                  >
                    <span className="font-mono text-[12px] font-semibold text-[#8FA6B4]">{pad(idx + 1)}</span>
                    <span className="flex-1 font-serif text-[20px] leading-snug text-[#142430] md:text-[22px]">
                      {faq.question}
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        isOpen ? 'border-[#152B38] bg-[#152B38] text-white' : 'border-[#C7D4DC] text-[#29495D]'
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl px-5 pb-6 pl-[calc(1.25rem+2.25rem)] text-[15px] leading-7 text-[#5F6F79] sm:px-6 sm:pb-7 sm:pl-[calc(1.5rem+2.25rem)]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* RELATED EXPEDITIONS — unchanged */}
      {related.length > 0 && (
        <section className="relative overflow-hidden border-t border-[#E1E5E0] bg-[#F1F3F0]">
          <div
            className="pointer-events-none absolute inset-0 opacity-90"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-90"
            aria-hidden="true"
          />
          <div className="relative z-10 mx-auto max-w-[1360px] px-4 py-14 min-[390px]:px-5 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
            <Reveal>
              <p className="text-[12px] font-medium tracking-[0.18em] text-[#536B5B]">
                Continue Exploring
              </p>
              <h2 className="mt-2 font-serif text-[34px] text-[#171A18]">
                Related Expeditions &amp; Progression
              </h2>
            </Reveal>
            <RevealStagger className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
              {related.map((item) => (
                <RevealItem key={item.slug}>
                  <ExpeditionCard expedition={item} />
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </section>
      )}

      {/* FINAL DOSSIER CTA — unchanged */}
      <section className="relative overflow-hidden bg-[#171A18] text-white">
        <img
          src={heroAsset.src}
          alt=""
          referrerPolicy="no-referrer"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover object-center"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#171A18]/95 via-[#171A18]/70 to-[#171A18]/20" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171A18]/80 via-transparent to-[#171A18]/30" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-[1360px] px-4 pb-10 pt-16 min-[390px]:px-5 sm:px-6 sm:pb-12 sm:pt-24 lg:px-10 lg:pt-32 lg:pb-14">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="flex items-center justify-center gap-3 font-mono text-[12px] tracking-[0.2em] uppercase">
              <span className="text-[#B5A58B]">Plan Your Ascent</span>
              <span className="text-white/70">/</span>
              <span className="text-white/85">Kathmandu Dispatch</span>
            </p>
            <h2 className="mt-4 font-serif text-[36px] font-normal leading-[1.06] tracking-tight text-white sm:text-[54px] lg:text-[62px]">
              Your Next Chapter Is Up There.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-[16px] leading-relaxed text-white/85">
              Start with a conversation about {expedition.name}. Our expedition leaders can help shape your plan around experience, season, and ambition.
            </p>
            <div className="mt-9">
              <Link
                to={`/enquire?expedition=${expedition.slug}`}
                className="inline-flex items-center gap-3 bg-white px-8 py-4 text-[12px] font-medium tracking-[0.16em] uppercase text-[#171A18] transition-colors hover:bg-[#B5A58B] hover:text-white"
              >
                <span>Plan A Private Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 border-t border-white/25 pt-6 text-center sm:mt-20 sm:flex-row sm:gap-10">
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-white/80">
              Nepal Based · Small Private Teams · Since 2004
            </p>
            <Link to="/team" className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-white/90 transition-colors hover:text-[#B5A58B]">
              <span>Meet The Expedition Team</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Mobile sticky enquiry */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DCE5EA] bg-white/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-24px_rgba(15,42,58,0.4)] backdrop-blur-xl min-[390px]:px-4 min-[390px]:pt-3 min-[390px]:pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
        <Link
          to={`/enquire?expedition=${expedition.slug}`}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#152B38] px-5 py-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2D4859]"
        >
          <span>Enquire About {expedition.name}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <Lightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}
