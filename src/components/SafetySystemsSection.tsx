import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Compass } from 'lucide-react';
import { IMAGES } from '../data/images';

interface SafetyProtocolCell {
  id: string;
  label: string;
  spec: string;
  altitudeBand: string;
  description: string;
}

const SAFETY_PROTOCOLS: SafetyProtocolCell[] = [
  {
    id: 'weather',
    label: 'Weather Monitoring',
    spec: '2× Daily Upper-Air',
    altitudeBand: '250 hPa Jet-Stream',
    description: 'Twice-daily synoptic forecasts synthesized from two independent European meteorological models.',
  },
  {
    id: 'comms',
    label: 'Satellite Comms',
    spec: 'Starlink + InReach',
    altitudeBand: 'Base Camp & Ridge',
    description: 'High-bandwidth Starlink relay at Base Camp paired with Garmin InReach telemetry on every rope team.',
  },
  {
    id: 'oxygen',
    label: 'Supplemental Oxygen',
    spec: '4 L/min Dual Mask',
    altitudeBand: 'Above 7,200 m',
    description: 'Verified Summit / Poisk oxygen cylinders, spare regulators, and backup masks staged at upper camps.',
  },
  {
    id: 'medical',
    label: 'Medical & Gamow',
    spec: 'Daily SpO2 + AMS',
    altitudeBand: 'All Acclimatisation Days',
    description: 'Structured Lake Louise AMS scoring, nocturnal oximetry logs, and portable hyperbaric Gamow chambers.',
  },
  {
    id: 'evac',
    label: 'Emergency Evacuation',
    spec: 'Pre-Funded Heli',
    altitudeBand: 'Up to 7,000 m',
    description: 'Pre-cleared helicopter evacuation dispatch and long-line mountain rescue readiness throughout windows.',
  },
  {
    id: 'route',
    label: 'Fixed-Line Rigging',
    spec: 'In-House Specialists',
    altitudeBand: 'Icefall to Summit',
    description: 'Dedicated Summit House route-fixing and icefall anchor teams—never anonymously subcontracted.',
  },
  {
    id: 'rescue',
    label: 'Kathmandu Desk',
    spec: '24 / 7 Dispatch',
    altitudeBand: 'Lazimpat HQ',
    description: 'Round-the-clock Kathmandu operations desk monitoring GPS tracks during every rotation and push.',
  },
  {
    id: 'ratio',
    label: 'Sherpa Guide Ratio',
    spec: '1 : 1 Personal',
    altitudeBand: 'Above Base Camp',
    description: 'All 8,000m climbers move with an assigned personal Climbing Sherpa from Base Camp to summit and back.',
  },
  {
    id: 'stewardship',
    label: 'Clean Glacier Charter',
    spec: '1 : 1 Pack-Out',
    altitudeBand: 'All Base Camps',
    description: 'Above-standard mountain crew wages, load-weight limits, and verified carry-down waste weighing.',
  },
];

export function SafetySystemsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProtocol = SAFETY_PROTOCOLS[activeIndex] ?? SAFETY_PROTOCOLS[0];

  return (
    <section
      aria-label="Safety Systems and Expedition Operations"
      className="border-b border-[#E8EAE6] bg-white text-[#171A18]"
    >
      <div className="mx-auto max-w-[1360px] px-6 py-20 lg:px-10 lg:py-28">
        {/* Section Header Matching HomePage Editorial System */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] font-medium tracking-[0.22em] uppercase text-[#536B5B] sm:text-[11px]">
              Safety Systems &amp; High-Altitude Operations
            </p>
            <h2 className="mt-3 font-serif text-[38px] leading-[1.03] tracking-[-0.025em] text-[#171A18] sm:text-[46px] lg:text-[52px]">
              The summit is optional.{' '}
              <span className="text-[#747A75]">Returning safely is not.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-[#747A75] sm:text-[15px]">
              Every Summit House climb is engineered around measurable redundancy—uniting meteorological routing, dual oxygen staging, and direct Kathmandu emergency coordination.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/training"
              className="inline-flex items-center gap-2 rounded-full border border-[#D7DED7] bg-white px-5 py-2.5 text-[13px] font-medium text-[#263A30] transition-colors hover:border-[#536B5B] hover:text-[#536B5B] whitespace-nowrap"
            >
              <Compass className="h-3.5 w-3.5 text-[#536B5B]" aria-hidden="true" />
              <span>Training &amp; Preparation</span>
            </Link>
            <Link
              to="/safety"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#171A18] transition-colors hover:text-[#536B5B] whitespace-nowrap"
            >
              <span>Full Safety Charter</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>

        {/* Main 2-Column Editorial Plate & 2x5 Specification Matrix */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 Columns: Gallery Mountain Plate + Overlapping OurStory-Style Field Card */}
          <div className="relative lg:col-span-5">
            <div className="rounded-2xl border border-[#E8EAE6] bg-white p-2.5 shadow-[0_22px_48px_-36px_rgba(23,26,24,0.4)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#171A18]">
                <img
                  src={IMAGES.baseCamp.src}
                  alt={IMAGES.baseCamp.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-center grayscale contrast-115 brightness-90"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171A18]/65 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2.5 px-1 text-[12px] text-[#747A75]">
                {IMAGES.baseCamp.caption}
              </p>
            </div>

            {/* Clean Synchronized Dark Obsidian Protocol Card matching OurStory "Since 2004" Motif */}
            <div className="relative z-10 mt-4 rounded-xl border border-[#E8EAE6] bg-white p-6 text-[#171A18] shadow-[0_20px_42px_-28px_rgba(23,26,24,0.3)] sm:ml-8 sm:-mt-14 sm:max-w-[330px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProtocol.id}
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="font-mono text-[10.5px] font-medium tracking-[0.2em] uppercase text-[#B5A58B]">
                    {activeProtocol.altitudeBand}
                  </p>
                  <p className="mt-2 font-serif text-[24px] leading-snug text-[#171A18]">
                    {activeProtocol.label}
                  </p>
                  <p className="mt-2 font-mono text-[12px] tabular-nums text-[#B5A58B]">
                    Standard · {activeProtocol.spec}
                  </p>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#626A64]">
                    {activeProtocol.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right 7 Columns: Clean Architectural 2x5 Protocol Specification Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#DDE2DC] bg-white shadow-[0_22px_48px_-38px_rgba(23,26,24,0.34)] sm:grid-cols-2">
              {SAFETY_PROTOCOLS.map((cell, index) => {
                const isSelected = index === activeIndex;

                return (
                  <button
                    key={cell.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={`group relative border-r border-b border-[#E8EAE6] p-6 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#536B5B] ${
                      isSelected ? 'bg-[#F7F8F6]' : 'bg-white hover:bg-[#F7F8F6]/70'
                    }`}
                  >
                    {/* Matching Top Hairline Reveal Indicator from ExpeditionCard */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#536B5B] transition-transform duration-300 origin-left ${
                        isSelected ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />

                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-serif text-[20px] leading-snug text-[#171A18]">
                        {cell.label}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-[#536B5B] shrink-0">
                        {cell.spec}
                      </span>
                    </div>

                    <p className="mt-2 text-[13px] leading-relaxed text-[#747A75]">
                      {cell.description}
                    </p>
                  </button>
                );
              })}

              {/* 10th Architectural Grid Cell matching Button Pattern across HomePage */}
              <Link
                to="/safety"
                className="group flex flex-col justify-between border-r border-b border-[#E8EAE6] bg-white p-6 text-[#171A18] transition-colors hover:bg-[#F7F8F6]"
              >
                <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#536B5B]">
                  Operational Standard
                </span>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="font-serif text-[22px] leading-tight text-[#171A18]">
                    Safety &amp; Expedition Operations
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
