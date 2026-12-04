import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { getExpeditionBySlug } from '../data/expeditions';
import { IMAGES, type ImageKey } from '../data/images';
import { Reveal } from './Reveal';

interface ObjectiveOption {
  id: string;
  title: string;
  descriptor: string;
  summary: string;
  image: ImageKey;
  objectPosition: string;
  expeditionSlugs: string[];
  finderHref: string;
  finderLabel: string;
  isPrivate?: boolean;
}

const OBJECTIVES: ObjectiveOption[] = [
  {
    id: 'first-himalayan',
    title: 'First Himalayan Summit',
    descriptor: '6,000m Peaks · Glacier Induction',
    summary:
      'Guided high-altitude introductions combining Khumbu or Hinku Valley acclimatization with fixed-line glacier training.',
    image: 'khumbuTrail',
    objectPosition: '50% 45%',
    expeditionSlugs: ['island-peak', 'mera-peak', 'lobuche-east'],
    finderHref: '/expeditions?category=6000m',
    finderLabel: 'Browse 6,000m Objectives',
  },
  {
    id: 'technical-climb',
    title: 'Technical Climb',
    descriptor: 'Grade III–IV · Granite & Steep Ice',
    summary:
      'Sculpted granite ridges, exposed mixed pitches, and 7,000m bridge objectives led by IFMGA and senior Sherpa specialists.',
    image: 'amaDablam',
    objectPosition: '55% 38%',
    expeditionSlugs: ['ama-dablam', 'baruntse', 'himlung-himal'],
    finderHref: '/peak-climbing',
    finderLabel: 'Explore Technical Peaks',
  },
  {
    id: '8000m-objective',
    title: '8,000m Objective',
    descriptor: '1:1 Sherpa Ratio · Dual Oxygen',
    summary:
      'Full-season Himalayan and Karakoram programmes across the fourteen highest peaks with dedicated medical and forecast support.',
    image: 'everestDawn',
    objectPosition: '52% 40%',
    expeditionSlugs: ['everest', 'manaslu', 'k2'],
    finderHref: '/8000m-peaks',
    finderLabel: 'View All 8,000m Peaks',
  },
  {
    id: 'seven-summits',
    title: 'Seven Summits',
    descriptor: 'Seven Continents · Unified Logistics',
    summary:
      'Continental high-point ascents from Antarctica and Alaska to the Andes under cohesive Kathmandu expedition management.',
    image: 'sevenSummits',
    objectPosition: '52% 40%',
    expeditionSlugs: ['aconcagua', 'denali', 'vinson-massif'],
    finderHref: '/seven-summits',
    finderLabel: 'Open Seven Summits Programme',
  },
  {
    id: 'private-expedition',
    title: 'Private Expedition',
    descriptor: '1:1 Guiding · Your Dates, Your Pace',
    summary: 'Built to order — speak directly with our Kathmandu expedition leaders to tailor dates, route, and private camp logistics.',
    image: 'manasluMassif',
    objectPosition: '50% 44%',
    expeditionSlugs: [],
    finderHref: '/expeditions',
    finderLabel: 'Not sure? Use the Expedition Finder',
    isPrivate: true,
  },
];

export function ChooseObjectiveSection() {
  const [activeId, setActiveId] = useState<string>(OBJECTIVES[0].id);
  const shouldReduceMotion = useReducedMotion();
  const activeObjective = OBJECTIVES.find((item) => item.id === activeId) ?? OBJECTIVES[0];
  const activeImage = IMAGES[activeObjective.image];
  const isCropFramed = 'cropFramed' in activeImage && Boolean(activeImage.cropFramed);
  const suitedExpeditions = activeObjective.expeditionSlugs
    .map((slug) => getExpeditionBySlug(slug))
    .filter((exp): exp is NonNullable<typeof exp> => Boolean(exp));

  return (
    <section id="choose-objective" aria-label="Choose Your Objective" className="border-b border-[#E8EAE6] bg-white text-[#171A18]">
      <div className="mx-auto max-w-[1360px] px-4 py-14 min-[390px]:px-5 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
        <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-[#536B5B]">Choose Your Objective</p>
            <h2 className="mt-3 font-serif text-[34px] leading-[1.03] tracking-[-0.025em] text-[#171A18] sm:text-[46px] lg:text-[52px]">Select Your Himalayan Pathway</h2>
          </div>
          <Link to="/expeditions" className="group inline-flex items-center gap-2 border-b border-[#536B5B] px-0 py-2 font-mono text-[10px] font-medium tracking-[0.16em] uppercase text-[#263A30] transition-colors hover:text-[#536B5B] whitespace-nowrap shrink-0">
            <span>Full Expedition Finder</span><ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Reveal>

        <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-[#747A75] sm:text-[15px]">Find a climb that fits your experience, ambition, and season—from a first glacier summit to a private high-altitude expedition.</p>

        <div role="group" aria-label="Filter expeditions by objective" className="mt-10 grid grid-cols-2 border-y border-[#E8EAE6] sm:grid-cols-3 lg:grid-cols-5">
          {OBJECTIVES.map((objective, idx) => {
            const isSelected = objective.id === activeObjective.id;
            return (
              <button key={objective.id} type="button" aria-pressed={isSelected} onClick={() => setActiveId(objective.id)} className={`relative min-h-[78px] border-r border-b border-[#E8EAE6] px-4 py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#536B5B] sm:min-h-[88px] sm:px-5 ${isSelected ? 'bg-[#F7F8F6]' : 'bg-white hover:bg-[#F7F8F6]/70'}`}>
                {isSelected && <motion.span layoutId="objective-active-rule" transition={{ type: 'spring', stiffness: 360, damping: 32 }} className="absolute inset-x-0 top-0 h-[2px] bg-[#536B5B]" />}
                <span className="block font-mono text-[9px] tracking-[0.16em] text-[#536B5B]">0{idx + 1}</span>
                <span className={`mt-1 block font-serif text-[16px] leading-tight sm:text-[18px] ${isSelected ? 'text-[#171A18]' : 'text-[#747A75]'}`}>{objective.title}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div key={activeObjective.id} initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }} className="relative h-full min-h-[300px] overflow-hidden bg-[#263A30] sm:min-h-[400px]">
                <img src={activeImage.src} alt={activeImage.alt} referrerPolicy="no-referrer" loading="lazy" style={{ objectPosition: activeObjective.objectPosition }} className={`absolute inset-0 h-full w-full object-cover ${isCropFramed ? 'scale-[1.14]' : ''}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101413]/85 via-[#101413]/15 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/80">{activeObjective.descriptor}</p>
                  <h3 className="mt-2 font-serif text-[30px] leading-tight text-white sm:text-[38px]">{activeObjective.title}</h3>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5 lg:py-3">
            <AnimatePresence mode="wait">
              <motion.div key={activeObjective.id} initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }} transition={{ duration: 0.24 }}>
                <p className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#536B5B]">A route shaped around you</p>
                <p className="mt-3 text-[14px] leading-relaxed text-[#626A64] sm:text-[15px]">{activeObjective.summary}</p>
                {activeObjective.isPrivate ? (
                  <div className="mt-6 border-y border-[#E8EAE6] py-5">
                    <p className="text-[14px] leading-relaxed text-[#171A18]">Private departures are built around your dates, route, and preferred pace, with direct support from our Kathmandu team.</p>
                    <Link to="/enquire" className="mt-5 inline-flex items-center gap-3 bg-[#171A18] px-5 py-3.5 text-[11px] font-medium tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#536B5B]">Plan a private departure <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  </div>
                ) : (
                  <>
                    <div className="mt-6 border-y border-[#E8EAE6]">
                      {suitedExpeditions.map((exp) => (
                        <Link key={exp.slug} to={`/${exp.routeBase}/${exp.slug}`} className="group flex items-center justify-between gap-4 border-b border-[#E8EAE6] py-4 last:border-b-0">
                          <span className="min-w-0">
                            <span className="block truncate font-serif text-[20px] text-[#171A18] transition-colors group-hover:text-[#536B5B]">{exp.name}</span>
                            <span className="mt-0.5 block font-mono text-[9px] tracking-[0.12em] uppercase text-[#747A75]">{exp.elevationDisplay} · {exp.durationDisplay}</span>
                          </span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#747A75] transition-transform group-hover:translate-x-1 group-hover:text-[#536B5B]" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                    <Link to={activeObjective.finderHref} className="group mt-5 inline-flex items-center gap-2 bg-[#171A18] px-5 py-3.5 text-[11px] font-medium tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#536B5B]">
                      <span>{activeObjective.finderLabel}</span><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

