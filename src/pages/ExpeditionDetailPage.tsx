import { useEffect, useRef, useState } from 'react';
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
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  Compass,
  MessageCircle,
  Minus,
  ShieldCheck,
} from 'lucide-react';
import { EXPEDITIONS, getExpeditionBySlug } from '../data/expeditions';
import { IMAGES } from '../data/images';
import { ExpeditionCard } from '../components/ExpeditionCard';
import { ExpeditionRouteMap } from '../components/ExpeditionRouteMap';
import { Lightbox, type LightboxItem } from '../components/Lightbox';
import { MediaImage } from '../components/MediaImage';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';

const DOSSIER_SECTIONS = [
  { id: 'overview', label: '01. Overview' },
  { id: 'highlights', label: '02. Highlights' },
  { id: 'route-map', label: '03. Route & Camps' },
  { id: 'itinerary', label: '04. Itinerary' },
  { id: 'logistics', label: '05. Operations' },
  { id: 'equipment', label: '06. Kit List' },
  { id: 'inclusions', label: '07. Inclusions' },
  { id: 'departures', label: '08. Departures' },
  { id: 'gallery', label: '09. Gallery' },
  { id: 'faqs', label: '10. FAQs' },
] as const;

export function ExpeditionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const expedition = getExpeditionBySlug(slug ?? '');
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const [activeSection, setActiveSection] = useState<string>('overview');
  const [selectedCampIndex, setSelectedCampIndex] = useState<number>(
    Math.max(0, (expedition?.camps.length ?? 1) - 1)
  );
  const [compactItinerary, setCompactItinerary] = useState(false);
  const [expandedStepIdx, setExpandedStepIdx] = useState<number | null>(0);
  const [activeGearTab, setActiveGearTab] = useState(0);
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
    setSelectedCampIndex(Math.max(0, (expedition?.camps.length ?? 1) - 1));
    setActiveGearTab(0);
    setExpandedStepIdx(0);
    setActiveSection('overview');
  }, [slug, expedition?.camps.length]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    DOSSIER_SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(sec.id);
            }
          });
        },
        {
          rootMargin: '-28% 0px -56% 0px',
          threshold: 0.02,
        }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [slug]);

  if (!expedition) {
    return (
      <div className="mx-auto max-w-[1360px] px-6 py-28 text-center lg:px-10">
        <p className="text-[12px] tracking-wider text-[#747A75]">404 · Route Not Found</p>
        <h1 className="mt-3 font-serif text-[42px] text-[#171A18]">Expedition Dossier Not Found</h1>
        <p className="mx-auto mt-4 max-w-md text-[15px] text-[#747A75]">
          The requested mountain or trekking route could not be located in our catalogue.
        </p>
        <Link
          to="/expeditions"
          className="mt-8 inline-flex items-center gap-2 bg-[#171A18] px-6 py-3 text-[13px] font-medium text-white hover:bg-[#536B5B]"
        >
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

  return (
    <div className="bg-[#F7F8F6] pb-20 text-[#171A18] lg:pb-0">
      {/* 1. CINEMATIC EXPEDITION HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-[78svh] w-full flex-col justify-end overflow-hidden bg-[#101413] text-white lg:min-h-[86svh]"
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
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#09131D]/40 via-transparent to-[#101413]/10" />
          <div className="absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-[#101413]/90 via-[#101413]/48 to-transparent" />
        </motion.div>

        <motion.div
          style={shouldReduceMotion ? undefined : { y: heroTextY, opacity: heroTextOpacity }}
          className="relative z-[14] mx-auto flex min-h-[78svh] w-full max-w-[1360px] flex-col items-center justify-end px-6 pb-12 pt-28 text-center sm:pb-14 lg:min-h-[86svh] lg:px-10 lg:pb-16 will-change-transform"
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
              className="mt-5 max-w-4xl font-serif text-[clamp(2.75rem,5.4vw,5.25rem)] font-normal leading-[0.98] tracking-[-0.035em] text-balance text-white drop-shadow-[0_3px_20px_rgba(0,0,0,0.28)]"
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
              className="mt-6 flex flex-wrap items-center justify-center gap-3"
            >
              <Link
                to={`/enquire?expedition=${expedition.slug}`}
                className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-[13px] font-semibold text-[#171A18] shadow-[0_12px_36px_-18px_rgba(0,0,0,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#F1E8D9] whitespace-nowrap shrink-0"
              >
                <span>Enquire For This Expedition</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#route-map"
                className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/[0.06] px-6 py-3.5 text-[13px] font-medium text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/15 whitespace-nowrap shrink-0"
              >
                <span>Inspect Route &amp; Itinerary</span>
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. KEY METRICS RIBBON */}
      <section className="relative overflow-hidden border-b border-[#E1E5E0] bg-alpine-surface">
        <div
          className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-90"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto grid max-w-[1360px] grid-cols-2 divide-y divide-[#DDE2DC] sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0 px-6 lg:px-10">
          <div className="py-6 pr-4 lg:py-7">
            <p className="font-mono text-[9px] font-medium tracking-[0.16em] uppercase text-[#747A75] sm:text-[10px]">Summit Altitude</p>
            <p className="mt-1.5 font-serif text-[22px] leading-none tabular-nums text-[#171A18] sm:text-[25px]">
              {expedition.elevationDisplay}
            </p>
          </div>
          <div className="py-6 sm:px-5 lg:py-7">
            <p className="font-mono text-[9px] font-medium tracking-[0.16em] uppercase text-[#747A75] sm:text-[10px]">Duration</p>
            <p className="mt-1.5 font-serif text-[22px] leading-none tabular-nums text-[#171A18] sm:text-[25px]">
              {expedition.durationDisplay}
            </p>
          </div>
          <div className="py-6 lg:px-5 lg:py-7">
            <p className="font-mono text-[9px] font-medium tracking-[0.16em] uppercase text-[#747A75] sm:text-[10px]">Technical Grade</p>
            <p className="mt-1.5 text-[13px] font-medium leading-snug text-[#171A18]">{expedition.difficulty}</p>
          </div>
          <div className="py-6 sm:px-5 lg:py-7">
            <p className="font-mono text-[9px] font-medium tracking-[0.16em] uppercase text-[#747A75] sm:text-[10px]">Primary Window</p>
            <p className="mt-1.5 text-[13px] font-medium text-[#171A18]">{expedition.bestSeason}</p>
          </div>
          <div className="col-span-2 py-6 sm:col-span-1 lg:py-7 lg:pl-5">
            <p className="font-mono text-[9px] font-medium tracking-[0.16em] uppercase text-[#747A75] sm:text-[10px]">Dossier Tariff</p>
            <p className="mt-1.5 text-[13px] font-semibold text-[#536B5B]">Custom / Enquiry Only</p>
          </div>
        </div>
      </section>

      {/* 3. STICKY DESKTOP DOSSIER SECTION JUMP-RAIL WITH LIVE SCROLL-SPY & PROGRESS */}
      <nav
        aria-label="Expedition dossier sections"
        className="sticky top-[74px] z-30 border-b border-[#DCE1DC] bg-white/88 shadow-[0_8px_24px_-22px_rgba(23,26,24,0.45)] backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-6 lg:px-10">
          <div className="flex items-center gap-1 overflow-x-auto py-1">
            {DOSSIER_SECTIONS.map((sec) => {
              const isSelected = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={() => setActiveSection(sec.id)}
                    className={`relative px-3 py-3 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 sm:text-[12px] ${
                    isSelected ? 'text-[#171A18]' : 'text-[#747A75] hover:text-[#171A18]'
                  }`}
                >
                  <span>{sec.label}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="dossier-section-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-x-2 bottom-0 h-[2px] bg-[#536B5B]"
                    />
                  )}
                </a>
              );
            })}
          </div>

          <Link
            to={`/enquire?expedition=${expedition.slug}`}
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-[#263A30] px-4 py-2 text-[12px] font-medium text-white transition-colors hover:bg-[#536B5B] whitespace-nowrap shrink-0"
          >
            <span>Enquire</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>

        {/* Reading Depth Progress Line */}
        <motion.div
          style={shouldReduceMotion ? undefined : { scaleX: readingProgress }}
          className="h-[2px] w-full origin-left bg-[#536B5B]/45"
          aria-hidden="true"
        />
      </nav>

      {/* MAIN TWO-COLUMN EDITORIAL BODY + STICKY ENQUIRY PANEL */}
      <div className="bg-[#F7F8F6]">
        <div className="mx-auto max-w-[1360px] px-6 py-14 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* LEFT 8 COLUMNS: DETAILED 10-CHAPTER EXPEDITION DOSSIER */}
            <div className="space-y-14 lg:col-span-8 lg:space-y-16">
              {/* 01. OVERVIEW */}
              <Reveal>
                <section id="overview" className="scroll-mt-36">
                  <p className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#536B5B] sm:text-[11px]">
                    01. Overview
                  </p>
                  <h2 className="mt-2 font-serif text-[34px] text-[#171A18]">
                    Expedition Overview
                  </h2>
                  <div className="mt-5 space-y-5 text-[16px] leading-relaxed text-[#747A75]">
                    {expedition.overview.map((para, idx) => (
                      <p
                        key={idx}
                        className={
                          idx === 0
                            ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[52px] first-letter:leading-[0.82] first-letter:text-[#171A18]'
                            : ''
                        }
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </section>
              </Reveal>

              {/* 02. EXPEDITION HIGHLIGHTS */}
              <Reveal>
                <section id="highlights" className="scroll-mt-36 border-t border-[#E8EAE6] pt-12">
                  <p className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#536B5B] sm:text-[11px]">
                    02. Distinctions
                  </p>
                  <h2 className="mt-2 font-serif text-[34px] leading-[1.06] tracking-[-0.02em] text-[#171A18] sm:text-[38px]">Key Highlights</h2>
                  <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {expedition.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-2xl border border-[#E8EAE6] bg-white p-5 text-[14px] leading-relaxed text-[#171A18] shadow-[0_12px_30px_-26px_rgba(23,26,24,0.4)]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#536B5B]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              {/* 03. ROUTE ARCHITECTURE */}
              <Reveal>
                <section id="route-map" className="scroll-mt-36 border-t border-[#E8EAE6] pt-12">
                  <p className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#536B5B] sm:text-[11px]">
                    03. Route Architecture
                  </p>
                  <h2 className="mt-2 mb-6 font-serif text-[34px] leading-[1.06] tracking-[-0.02em] text-[#171A18] sm:text-[38px]">
                    The Ascent, Camp by Camp
                  </h2>

                  <ExpeditionRouteMap
                    camps={expedition.camps}
                    peakName={expedition.name}
                    region={expedition.region}
                    imageKey={expedition.gallery[selectedCampIndex % expedition.gallery.length] ?? expedition.image}
                    selectedIndex={selectedCampIndex}
                    onSelectCamp={setSelectedCampIndex}
                  />
                </section>
              </Reveal>

              {/* 04. ANIMATED INTERACTIVE DAY-BY-DAY ITINERARY */}
              <Reveal>
                <section id="itinerary" className="scroll-mt-36 border-t border-[#E8EAE6] pt-12">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                      <p className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#536B5B] sm:text-[11px]">
                        04. Schedule
                      </p>
                      <h2 className="mt-2 font-serif text-[34px] leading-[1.06] tracking-[-0.02em] text-[#171A18] sm:text-[38px]">
                        Expedition Itinerary
                      </h2>
                    </div>
                    <div role="group" aria-label="Filter itinerary stages" className="inline-flex self-start rounded-full border border-[#DDE2DC] bg-white p-1 sm:self-auto">
                      <button
                        type="button"
                        onClick={() => setCompactItinerary(false)}
                        aria-pressed={!compactItinerary}
                        className={`rounded-full px-4 py-2 text-[12px] font-medium transition-colors ${!compactItinerary ? 'bg-[#263A30] text-white' : 'text-[#747A75] hover:text-[#171A18]'}`}
                      >All stages</button>
                      <button
                        type="button"
                        onClick={() => { setCompactItinerary(true); setExpandedStepIdx(0); }}
                        aria-pressed={compactItinerary}
                        className={`rounded-full px-4 py-2 text-[12px] font-medium transition-colors ${compactItinerary ? 'bg-[#263A30] text-white' : 'text-[#747A75] hover:text-[#171A18]'}`}
                      >Focus one</button>
                    </div>
                  </div>

                  <div className="relative mt-8 space-y-4 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-[1px] before:bg-[#E8EAE6]">
                    {expedition.itinerary.map((step, index) => {
                      const isExpanded = !compactItinerary || expandedStepIdx === index;
                      return (
                        <motion.div
                          key={step.day}
                          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.15 }}
                          transition={{
                            duration: 0.45,
                            delay: shouldReduceMotion ? 0 : Math.min(index * 0.05, 0.25),
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="relative"
                        >
                          {/* Timeline Node */}
                          <span
                            aria-hidden="true"
                            className={`absolute -left-[22px] top-6 h-2.5 w-2.5 border transition-colors ${
                              isExpanded
                                ? 'border-[#171A18] bg-[#536B5B]'
                                : 'border-[#536B5B] bg-white'
                            }`}
                          />

                          <div
                            className={`overflow-hidden rounded-2xl border transition-colors ${
                              isExpanded
                                ? 'border-[#C7D0C8] bg-white shadow-[0_16px_34px_-28px_rgba(23,26,24,0.5)]'
                                : 'border-[#E8EAE6] bg-white/70 hover:border-[#B5A58B]'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                if (!compactItinerary) {
                                  setCompactItinerary(true);
                                  setExpandedStepIdx(index);
                                } else {
                                  setExpandedStepIdx(expandedStepIdx === index ? null : index);
                                }
                              }}
                              aria-expanded={isExpanded}
                              className="flex w-full items-start justify-between gap-4 p-5 text-left cursor-pointer"
                            >
                              <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-12 sm:items-baseline">
                                <div className="sm:col-span-4">
                                  <p className="font-mono text-[12px] font-medium text-[#536B5B]">
                                    {String(index + 1).padStart(2, '0')} · {step.day}
                                  </p>
                                  <p className="mt-0.5 font-mono text-[12px] tabular-nums text-[#747A75]">
                                    {step.altitude}
                                  </p>
                                </div>
                                <div className="sm:col-span-8">
                                  <h3 className="font-serif text-[22px] leading-snug text-[#171A18]">
                                    {step.title}
                                  </h3>
                                </div>
                              </div>
                              <ChevronDown
                                className={`mt-1 h-4 w-4 shrink-0 text-[#747A75] transition-transform duration-200 ${
                                  isExpanded ? 'rotate-180 text-[#171A18]' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </button>

                            <AnimatePresence initial={false}>
                              {isExpanded && (
                                <motion.div
                                  initial={
                                    shouldReduceMotion
                                      ? { opacity: 1 }
                                      : { opacity: 0, height: 0 }
                                  }
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={
                                    shouldReduceMotion
                                      ? { opacity: 0 }
                                      : { opacity: 0, height: 0 }
                                  }
                                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                                  className="overflow-hidden"
                                >
                                  <div className="border-t border-[#E8EAE6] px-5 py-4 sm:grid sm:grid-cols-12 sm:gap-2">
                                    <div className="hidden sm:block sm:col-span-4 font-mono text-[11px] uppercase tracking-wider text-[#747A75]">
                                      Stage Briefing
                                    </div>
                                    <p className="sm:col-span-8 text-[14px] leading-relaxed text-[#747A75]">
                                      {step.description}
                                    </p>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </section>
              </Reveal>

              {/* 05. OPERATIONS, TEAM, OXYGEN & SAFETY STANDARDS */}
              <Reveal>
                <section id="logistics" className="scroll-mt-36 border-t border-[#E8EAE6] pt-12">
                  <p className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#536B5B] sm:text-[11px]">
                    05. Operations &amp; Preparation
                  </p>
                  <h2 className="mt-2 font-serif text-[34px] leading-[1.06] tracking-[-0.02em] text-[#171A18] sm:text-[38px]">
                    Logistics, Team &amp; Physiological Standards
                  </h2>

                  <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="rounded-2xl border border-[#E8EAE6] bg-white p-6 shadow-[0_12px_30px_-26px_rgba(23,26,24,0.4)]">
                      <h3 className="font-serif text-[22px] text-[#171A18]">
                        Acclimatization Schedule
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#747A75]">
                        {expedition.acclimatization}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#E8EAE6] bg-white p-6 shadow-[0_12px_30px_-26px_rgba(23,26,24,0.4)]">
                      <h3 className="font-serif text-[22px] text-[#171A18]">
                        Accommodation Standards
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#747A75]">
                        {expedition.accommodation}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#E8EAE6] bg-white p-6 shadow-[0_12px_30px_-26px_rgba(23,26,24,0.4)]">
                      <h3 className="font-serif text-[22px] text-[#171A18]">
                        Meals &amp; Mountain Logistics
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#747A75]">
                        {expedition.mealsAndLogistics}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#E8EAE6] bg-white p-6 shadow-[0_12px_30px_-26px_rgba(23,26,24,0.4)]">
                      <h3 className="font-serif text-[22px] text-[#171A18]">
                        Expedition Team &amp; Ratio
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#747A75]">
                        {expedition.teamRatio}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#E8EAE6] bg-white p-6 shadow-[0_12px_30px_-26px_rgba(23,26,24,0.4)]">
                      <h3 className="font-serif text-[22px] text-[#171A18]">
                        Safety &amp; Medical Support
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#747A75]">
                        {expedition.safetyAndMedical}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#E8EAE6] bg-white p-6 shadow-[0_12px_30px_-26px_rgba(23,26,24,0.4)]">
                      <h3 className="font-serif text-[22px] text-[#171A18]">
                        Required Experience &amp; Fitness
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#747A75]">
                        {expedition.requiredExperience}
                      </p>
                    </div>
                  </div>

                  {/* Operational Assurance Callout */}
                  <div className="mt-8 rounded-2xl border border-[#DDE2DC] bg-white p-7 shadow-[0_16px_38px_-30px_rgba(23,26,24,0.5)]">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                      <div className="max-w-xl space-y-2">
                        <div className="flex items-center gap-2 text-[12px] font-medium tracking-[0.14em] text-[#536B5B]">
                          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                          <span>
                            {isHighAltitudeClimb
                              ? 'High-Altitude Oxygen, Weather & Evacuation Standard'
                              : 'Trail Medical Monitoring & Evacuation Standard'}
                          </span>
                        </div>
                        <p className="text-[14px] leading-relaxed text-[#747A75]">
                          {isHighAltitudeClimb
                            ? 'Operated directly by our Kathmandu headquarters with redundant high-flow oxygen systems, daily upper-tropospheric jet stream forecasting, Base Camp hyperbaric chambers, and insured helicopter coordination.'
                            : 'Guided by government-licensed Nepalese leaders trained in Lake Louise AMS scoring, daily pulse oximetry checks, and 24/7 Kathmandu helicopter evacuation dispatch.'}
                        </p>
                      </div>
                      <Link
                        to="/safety"
                        className="inline-flex items-center gap-2 rounded-full border border-[#D5DBD5] bg-white px-5 py-2.5 text-[12px] font-medium text-[#171A18] transition-colors hover:border-[#536B5B] hover:text-[#536B5B] whitespace-nowrap shrink-0"
                      >
                        <span>Read Safety Charter</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </section>
              </Reveal>

              {/* 06. EQUIPMENT & PACKING LIST */}
              <Reveal>
                <section id="equipment" className="scroll-mt-36 border-t border-[#E8EAE6] pt-12">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                      <p className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#536B5B] sm:text-[11px]">
                        06. Kit Specification
                      </p>
                      <h2 className="mt-2 font-serif text-[34px] leading-[1.06] tracking-[-0.02em] text-[#171A18] sm:text-[38px]">
                        Equipment &amp; Packing List
                      </h2>
                    </div>
                    <Link
                      to="/training"
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#536B5B] hover:text-[#171A18] transition-colors whitespace-nowrap"
                    >
                      <Compass className="h-4 w-4" aria-hidden="true" />
                      <span>Pre-Climb Training Guide</span>
                    </Link>
                  </div>

                  <div role="group" aria-label="Filter equipment by category" className="mt-6 flex flex-wrap gap-2">
                    {expedition.equipmentCategories.map((group, idx) => {
                      const isActive = activeGearTab === idx;
                      return (
                        <button
                          key={group.category}
                          type="button"
                          onClick={() => setActiveGearTab(idx)}
                          aria-pressed={isActive}
                            className={`relative overflow-hidden rounded-full border px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                            isActive
                              ? 'border-[#171A18] text-white'
                              : 'border-[#E8EAE6] bg-white text-[#171A18] hover:border-[#536B5B]'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId={`gear-tab-${expedition.slug}`}
                              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                              className="absolute inset-0 bg-[#171A18]"
                            />
                          )}
                          <span className="relative z-10">{group.category}</span>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    {expedition.equipmentCategories[activeGearTab] && (
                      <motion.ul
                        key={expedition.equipmentCategories[activeGearTab].category}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-5 space-y-3 rounded-2xl border border-[#E8EAE6] bg-white p-6 shadow-[0_12px_30px_-26px_rgba(23,26,24,0.4)]"
                      >
                        {expedition.equipmentCategories[activeGearTab].items.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-[14px] text-[#171A18]">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#536B5B]" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </section>
              </Reveal>

              {/* 07. WHAT'S INCLUDED & EXCLUDED */}
              <Reveal>
                <section id="inclusions" className="scroll-mt-36 border-t border-[#E8EAE6] pt-12">
                  <p className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#536B5B] sm:text-[11px]">
                    07. Dossier Scope
                  </p>
                  <h2 className="mt-2 font-serif text-[34px] leading-[1.06] tracking-[-0.02em] text-[#171A18] sm:text-[38px]">
                    What Is Included &amp; Excluded
                  </h2>

                  <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
                    <div className="rounded-2xl border border-[#E8EAE6] bg-white p-7 shadow-[0_12px_30px_-26px_rgba(23,26,24,0.4)]">
                      <h3 className="font-serif text-[24px] text-[#171A18]">
                        Included in Expedition
                      </h3>
                      <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-[#747A75]">
                        {expedition.included.map((inc) => (
                          <li key={inc} className="flex items-start gap-2.5">
                            <Check className="mt-1 h-4 w-4 shrink-0 text-[#536B5B]" aria-hidden="true" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-[#E8EAE6] bg-white p-7 shadow-[0_12px_30px_-26px_rgba(23,26,24,0.4)]">
                      <h3 className="font-serif text-[24px] text-[#171A18]">Excluded</h3>
                      <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-[#747A75]">
                        {expedition.excluded.map((exc) => (
                          <li key={exc} className="flex items-start gap-2.5">
                            <Minus className="mt-1 h-4 w-4 shrink-0 text-[#B5A58B]" aria-hidden="true" />
                            <span>{exc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>
              </Reveal>

              {/* 08. AVAILABLE DEPARTURE DATES & PRICING INFORMATION */}
              <Reveal>
                <section id="departures" className="scroll-mt-36 border-t border-[#E8EAE6] pt-12">
                  <p className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#536B5B] sm:text-[11px]">
                    08. Scheduling &amp; Tariffs
                  </p>
                  <h2 className="mt-2 font-serif text-[34px] leading-[1.06] tracking-[-0.02em] text-[#171A18] sm:text-[38px]">
                    Departure Windows &amp; Booking Information
                  </h2>
                  <p className="mt-3 text-[14px] text-[#747A75]">
                    Permit fees, oxygen cylinder allocations, and private helicopter transfers vary by group size and season. Exact quotations are issued in a personalised Kathmandu operations dossier upon enquiry.
                  </p>

                  <div className="mt-6 divide-y divide-[#E8EAE6] overflow-hidden rounded-2xl border border-[#E8EAE6] bg-white shadow-[0_12px_30px_-26px_rgba(23,26,24,0.4)]">
                    {expedition.departureWindows.map((win) => (
                      <div
                        key={win.season}
                        className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                      >
                        <div>
                          <p className="font-serif text-[21px] text-[#171A18]">{win.season}</p>
                          <p className="mt-0.5 text-[13px] text-[#747A75]">{win.dates}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-[13px] font-medium text-[#536B5B]">{win.status}</span>
                          <Link
                            to={`/enquire?expedition=${expedition.slug}`}
                            className="bg-[#171A18] px-4 py-2 text-[12px] font-medium text-white transition-colors hover:bg-[#536B5B] whitespace-nowrap"
                          >
                            Request Dates
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>

              {/* 09. PHOTO GALLERY */}
              <Reveal>
                <section id="gallery" className="scroll-mt-36 border-t border-[#E8EAE6] pt-12">
                  <p className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#536B5B] sm:text-[11px]">
                    09. Visual Field Record
                  </p>
                  <h2 className="mt-2 font-serif text-[34px] leading-[1.06] tracking-[-0.02em] text-[#171A18] sm:text-[38px]">
                    Expedition Photography
                  </h2>
                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {expedition.gallery.map((imgKey, idx) => (
                      <motion.button
                        key={`${imgKey}-${idx}`}
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="group block overflow-hidden rounded-2xl border border-[#E8EAE6] bg-white p-2.5 text-left transition-all hover:-translate-y-1 hover:border-[#B5A58B] hover:shadow-[0_18px_38px_-26px_rgba(23,26,24,0.35)] cursor-pointer"
                      >
                        <MediaImage
                          imageKey={imgKey}
                          aspectClassName="aspect-[4/3]"
                          className="group-hover:[&_img]:scale-[1.04]"
                        />
                        <p className="mt-2.5 px-1 font-serif text-[14px] italic text-[#747A75]">
                          {IMAGES[imgKey].caption}
                        </p>
                      </motion.button>
                    ))}
                  </div>
                </section>
              </Reveal>

              {/* 10. FAQS */}
              <Reveal>
                <section id="faqs" className="scroll-mt-36 border-t border-[#E8EAE6] pt-12">
                  <p className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#536B5B] sm:text-[11px]">
                    10. Questions
                  </p>
                  <h2 className="mt-2 font-serif text-[34px] leading-[1.06] tracking-[-0.02em] text-[#171A18] sm:text-[38px]">
                    {expedition.name} FAQs
                  </h2>

                  <div className="mt-6 divide-y divide-[#E8EAE6] border-y border-[#E8EAE6]">
                    {expedition.faqs.map((faq, idx) => {
                      const isOpen = openFaqIdx === idx;
                      return (
                        <div key={faq.question} className="py-4">
                          <button
                            type="button"
                            onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-4 py-2 text-left font-serif text-[22px] text-[#171A18] cursor-pointer"
                          >
                            <span>{faq.question}</span>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-[#747A75] transition-transform duration-200 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={
                                  shouldReduceMotion
                                    ? { opacity: 1 }
                                    : { opacity: 0, height: 0 }
                                }
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={
                                  shouldReduceMotion
                                    ? { opacity: 0 }
                                    : { opacity: 0, height: 0 }
                                }
                                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                                className="overflow-hidden"
                              >
                                <p className="mt-2 pb-2 text-[14px] leading-relaxed text-[#747A75]">
                                  {faq.answer}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </Reveal>
            </div>

            {/* STICKY DESKTOP ENQUIRY PANEL */}
            <aside className="lg:col-span-4">
              <div className="relative overflow-hidden rounded-2xl border border-[#DDE2DC] bg-white p-6 shadow-[0_24px_60px_-38px_rgba(23,26,24,0.34)] lg:sticky lg:top-32 lg:p-7">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#536B5B] via-[#B5A58B] to-transparent" aria-hidden="true" />
                <div
                  className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-90"
                  aria-hidden="true"
                />
                <div className="relative z-10">
                  <p className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#536B5B] sm:text-[11px]">
                    Kathmandu Expedition Desk
                  </p>
                  <h2 className="mt-2 font-serif text-[28px] leading-tight text-[#171A18]">
                    {expedition.name}
                  </h2>
                  <p className="mt-1 font-mono text-[13px] tabular-nums text-[#747A75]">
                    {expedition.elevationDisplay} · {expedition.durationDisplay}
                  </p>

                  <dl className="mt-6 space-y-3 border-y border-[#E8EAE6] py-5 text-[13px]">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#747A75]">Tariff Policy</dt>
                      <dd className="font-medium text-[#171A18]">Enquiry Only</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#747A75]">Primary Window</dt>
                      <dd className="font-medium text-right text-[#171A18]">
                        {expedition.bestSeason}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#747A75]">Guiding Format</dt>
                      <dd className="font-medium text-right text-[#171A18]">
                        Private or Small Team
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#747A75]">Team Ratio</dt>
                      <dd className="font-medium text-right text-[#171A18] max-w-[190px]">
                        {expedition.teamRatio}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 space-y-2">
                    <div className="flex items-center gap-2 text-[12px] font-medium text-[#171A18]">
                      <Calendar className="h-3.5 w-3.5 text-[#536B5B]" aria-hidden="true" />
                      <span>Seasonal Availability</span>
                    </div>
                    {expedition.departureWindows.map((w) => (
                      <p key={w.season} className="text-[13px] text-[#747A75]">
                        {w.season}: {w.dates}
                      </p>
                    ))}
                  </div>

                  <div className="mt-7 space-y-3">
                    <Link
                      to={`/enquire?expedition=${expedition.slug}`}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#263A30] py-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#536B5B]"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <a
                      href={`https://wa.me/9779800000000?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-[#DDE2DC] bg-white py-3 text-[13px] font-medium text-[#171A18] transition-colors hover:border-[#536B5B] hover:text-[#536B5B]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#536B5B]" aria-hidden="true" />
                      <span>WhatsApp Operations Desk</span>
                    </a>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E8EAE6] pt-4 text-[12px]">
                    <Link to="/training" className="text-[#536B5B] hover:text-[#171A18] transition-colors">
                      Readiness &amp; Gear
                    </Link>
                    <Link to="/faq" className="text-[#536B5B] hover:text-[#171A18] transition-colors">
                      Expedition FAQs
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* RELATED EXPEDITIONS */}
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
          <div className="relative z-10 mx-auto max-w-[1360px] px-6 py-20 lg:px-10 lg:py-24">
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

      {/* FINAL DOSSIER CTA — aligned with the Home page consultation banner */}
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
        <div className="relative z-10 mx-auto max-w-[1360px] px-6 pt-24 pb-12 lg:px-10 lg:pt-32 lg:pb-14">
          <Reveal className="max-w-2xl">
            <p className="flex items-center gap-3 font-mono text-[12px] tracking-[0.2em] uppercase">
              <span className="text-[#B5A58B]">Plan Your Ascent</span>
              <span className="text-white/70">/</span>
              <span className="text-white/85">Kathmandu Dispatch</span>
            </p>
            <h2 className="mt-4 font-serif text-[42px] font-normal leading-[1.06] tracking-tight text-white sm:text-[54px] lg:text-[62px]">
              Your Next Chapter Is Up There.
            </h2>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-white/85">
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
          <div className="mt-20 flex flex-col justify-between gap-4 border-t border-white/25 pt-6 sm:flex-row sm:items-center">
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

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DDE2DC] bg-white/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-24px_rgba(23,26,24,0.35)] backdrop-blur-xl lg:hidden">
        <Link
          to={`/enquire?expedition=${expedition.slug}`}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#263A30] px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#536B5B]"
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
