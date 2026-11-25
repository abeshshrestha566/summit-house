import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { IMAGES, type ImageKey } from '../data/images';

interface StoryChapter {
  number: string;
  kicker: string;
  title: string;
  body: string;
  metricLabel: string;
  metricValue: string;
  image: ImageKey;
  figureLabel: string;
}

const STORY_CHAPTERS: StoryChapter[] = [
  {
    number: '01',
    kicker: 'Kathmandu Ownership',
    title: 'An independent Himalayan house built on Nepalese leadership.',
    body: 'Operating directly out of Lazimpat, Kathmandu, Summit House designs private and small-team expeditions across Nepal’s great mountain ranges. We remove overseas middlemen so every climbing permit, base camp kitchen, and oxygen cache is overseen firsthand by people who call the Himalaya home.',
    metricLabel: 'Headquarters',
    metricValue: 'Lazimpat · 1,400m',
    image: 'amaDablam',
    figureLabel: 'Fig. 01 — Southwest ridge of Ama Dablam (6,812m) above Pangboche.',
  },
  {
    number: '02',
    kicker: '1:1 Sherpa Partnership',
    title: 'Dedicated personal Climbing Sherpa support from Base Camp to summit.',
    body: 'Every 8,000-metre climber moves alongside a named senior Climbing Sherpa from our Khumbu, Makalu, and Rolwaling roster. Teams are assigned thirty days prior to arrival so rope strategies, pacing, and summit-day oxygen staging are deeply rehearsed.',
    metricLabel: 'Guiding Ratio',
    metricValue: '1 : 1 Personal Sherpa',
    image: 'sherpaRidge',
    figureLabel: 'Fig. 02 — High-altitude lead managing fixed lines on an exposed knife-edge ridge.',
  },
  {
    number: '03',
    kicker: 'Physiological Discipline',
    title: 'Conservative acclimatization paired with redundant life-support.',
    body: 'We never compress valley approaches or upper-camp rotations. Daily pulse oximetry, Lake Louise scoring, Meteotest jet-stream telemetry, and dual high-flow oxygen regulators ensure decisions on the Lhotse Face or South Col are guided by clarity.',
    metricLabel: 'Monitoring',
    metricValue: '24/7 SpO2 & Telemetry',
    image: 'baseCamp',
    figureLabel: 'Fig. 03 — Heated Base Camp quarters staged on glacial moraine beneath seven-thousanders.',
  },
  {
    number: '04',
    kicker: 'Living Heritage',
    title: 'Fair mountain charters and pack-out stewardship across every glacier.',
    body: 'From introductory crampon steps on Island Peak to standing atop Mount Everest or Manaslu, our responsibility extends to the valleys that sustain us: above-standard crew compensation, balanced porter load ceilings, and mandatory glacier pack-out audits.',
    metricLabel: 'Stewardship',
    metricValue: '100% Pack-Out Charter',
    image: 'khumbuTrail',
    figureLabel: 'Fig. 04 — Carved stone mani walls along the upper Khumbu trail toward Tengboche.',
  },
];

export function ScrollStorySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const frameParallaxY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    chapterRefs.current.forEach((el, idx) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(idx);
            }
          });
        },
        {
          rootMargin: '-38% 0px -42% 0px',
          threshold: 0.05,
        }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const activeChapter = STORY_CHAPTERS[activeIndex] ?? STORY_CHAPTERS[0];
  const activeImage = IMAGES[activeChapter.image];

  return (
    <section
      id="house-introduction"
      ref={containerRef}
      className="relative border-b border-[#E8EAE6] bg-white"
    >
      <div className="mx-auto max-w-[1360px] px-6 py-20 lg:px-10 lg:py-28">
        {/* Top Editorial Intro Header */}
        <div className="max-w-3xl border-b border-[#E8EAE6] pb-10">
          <p className="font-mono text-[12px] font-medium tracking-[0.18em] uppercase text-[#536B5B]">
            Kathmandu Heritage &amp; High-Altitude Craft
          </p>
          <h2 className="mt-3 font-serif text-[38px] leading-[1.08] text-[#171A18] sm:text-[48px]">
            Four pillars that govern every Summit House ascent.
          </h2>
        </div>

        {/* Two-Column Scroll Storytelling Grid */}
        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Scrolling Narrative Chapters */}
          <div className="space-y-8 lg:col-span-5 lg:space-y-24 lg:py-8">
            {STORY_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={chapter.number}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer border-t border-[#E8EAE6] pt-6 transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-65 hover:opacity-90'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[12px] font-medium tracking-[0.16em] uppercase text-[#536B5B]">
                      {chapter.number} · {chapter.kicker}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-[#747A75]">
                      {chapter.metricValue}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-[28px] leading-[1.16] text-[#171A18] sm:text-[32px]">
                    {chapter.title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-relaxed text-[#747A75]">
                    {chapter.body}
                  </p>

                  {/* Mobile inline image preview so mobile users also see each chapter's photograph */}
                  <div className="mt-5 border border-[#E8EAE6] bg-[#F7F8F6] p-2.5 lg:hidden">
                    <div className="aspect-[4/3] overflow-hidden bg-[#171A18]">
                      <img
                        src={IMAGES[chapter.image].src}
                        alt={IMAGES[chapter.image].alt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-2 font-serif text-[13px] italic text-[#747A75]">
                      {chapter.figureLabel}
                    </p>
                  </div>

                  {idx === STORY_CHAPTERS.length - 1 && (
                    <div className="mt-7">
                      <Link
                        to="/about"
                        className="inline-flex items-center gap-2 border-b border-[#171A18] pb-1 text-[14px] font-medium text-[#171A18] transition-colors hover:border-[#536B5B] hover:text-[#536B5B]"
                      >
                        <span>Discover Our Philosophy</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Sticky Pinned Editorial Photograph (Desktop) */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-7 lg:block">
            <motion.div
              style={shouldReduceMotion ? undefined : { y: frameParallaxY }}
              className="will-change-transform"
            >
              <div className="border border-[#E8EAE6] bg-[#F7F8F6] p-3.5">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#171A18]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeChapter.image}
                      src={activeImage.src}
                      alt={activeImage.alt}
                      referrerPolicy="no-referrer"
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 1.04 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.99 }
                      }
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>

                  {/* Subtle top-right chapter indicator */}
                  <div className="pointer-events-none absolute top-4 right-4 border border-white/25 bg-[#171A18]/65 px-3 py-1.5 font-mono text-[11px] tabular-nums tracking-[0.14em] text-white backdrop-blur-xs">
                    {activeChapter.number} / 0{STORY_CHAPTERS.length}
                  </div>
                </div>

                {/* Figure Caption + Interactive Chapter Stepper */}
                <div className="mt-3.5 flex items-center justify-between gap-4 px-1">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={activeChapter.figureLabel}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="font-serif text-[14px] italic text-[#747A75]"
                    >
                      {activeChapter.figureLabel}
                    </motion.p>
                  </AnimatePresence>

                  <div className="flex items-center gap-1.5 shrink-0" role="tablist" aria-label="Story chapters">
                    {STORY_CHAPTERS.map((chap, idx) => {
                      const isCurrent = idx === activeIndex;
                      return (
                        <button
                          key={chap.number}
                          type="button"
                          role="tab"
                          aria-selected={isCurrent}
                          aria-label={`View chapter ${chap.number}: ${chap.kicker}`}
                          onClick={() => {
                            setActiveIndex(idx);
                            chapterRefs.current[idx]?.scrollIntoView({
                              behavior: 'smooth',
                              block: 'center',
                            });
                          }}
                          className={`h-1.5 transition-all cursor-pointer ${
                            isCurrent
                              ? 'w-7 bg-[#536B5B]'
                              : 'w-2.5 bg-[#D4D8D1] hover:bg-[#747A75]'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
