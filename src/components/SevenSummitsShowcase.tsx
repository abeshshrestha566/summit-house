import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Globe } from 'lucide-react';
import { IMAGES, type ImageKey } from '../data/images';

interface ContinentalSummit {
  slug: string;
  name: string;
  continent: string;
  elevation: string;
  countryCoords: string;
  routeNote: string;
  image: ImageKey;
}

const SEVEN_SUMMITS_LIST: ContinentalSummit[] = [
  {
    slug: 'everest',
    name: 'Mount Everest',
    continent: 'Asia',
    elevation: '8,848.86 m',
    countryCoords: 'Nepal · 27°59′17″ N · 86°55′31″ E',
    routeNote: 'South Col Ridge with 1:1 Climbing Sherpa leadership',
    image: 'everestDawn',
  },
  {
    slug: 'aconcagua',
    name: 'Mount Aconcagua',
    continent: 'South America',
    elevation: '6,961 m',
    countryCoords: 'Argentina · 32°39′11″ S · 70°00′42″ W',
    routeNote: 'Vacas Valley Polish Traverse & Plaza Argentina approach',
    image: 'manasluMassif',
  },
  {
    slug: 'denali',
    name: 'Denali',
    continent: 'North America',
    elevation: '6,190 m',
    countryCoords: 'Alaska, USA · 63°04′08″ N · 151°00′23″ W',
    routeNote: 'West Buttress Arctic expedition with sled-hauling logistics',
    image: 'sevenSummits',
  },
  {
    slug: 'kilimanjaro',
    name: 'Mount Kilimanjaro',
    continent: 'Africa',
    elevation: '5,895 m',
    countryCoords: 'Tanzania · 03°04′33″ S · 37°21′12″ E',
    routeNote: '8-day Lemosho & Northern Circuit acclimatisation traverse',
    image: 'khumbuTrail',
  },
  {
    slug: 'elbrus',
    name: 'Mount Elbrus',
    continent: 'Europe',
    elevation: '5,642 m',
    countryCoords: 'Caucasus · 43°21′18″ N · 42°26′21″ E',
    routeNote: 'Baksan Valley acclimatisation & South Face glacier climb',
    image: 'sherpaRidge',
  },
  {
    slug: 'vinson-massif',
    name: 'Mount Vinson',
    continent: 'Antarctica',
    elevation: '4,892 m',
    countryCoords: 'Ellsworth Mtns · 78°31′31″ S · 85°37′01″ W',
    routeNote: 'Union Glacier polar charter & Sentinel Range High Camp',
    image: 'baseCamp',
  },
  {
    slug: 'puncak-jaya',
    name: 'Carstensz Pyramid (Puncak Jaya)',
    continent: 'Oceania',
    elevation: '4,884 m',
    countryCoords: 'Papua, Indonesia · 04°04′44″ S · 137°09′30″ E',
    routeNote: 'Technical limestone summit ridge & helipad base access',
    image: 'amaDablam',
  },
];

export function SevenSummitsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activePeak = SEVEN_SUMMITS_LIST[activeIndex] ?? SEVEN_SUMMITS_LIST[0];
  const activeImage = IMAGES[activePeak.image];
  const isCropFramed = 'cropFramed' in activeImage && Boolean(activeImage.cropFramed);

  return (
    <section
      aria-label="The Seven Summits Programme"
      className="relative overflow-hidden border-b border-[#E8EAE6] bg-white text-[#171A18]"
    >
      {/* Tactile Himalayan Mountain Ridge & Topographic Contour Texture */}
      <div
        className="pointer-events-none absolute inset-0 bg-mountain-ridge-texture opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-95"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 py-14 min-[390px]:px-5 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Summit House Editorial Typography + Interactive 7-Peak Selector */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-[12px] font-medium tracking-[0.18em] uppercase text-[#536B5B]">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Continental Horizons</span>
            </div>

            <h2 className="mt-2.5 font-serif text-[33px] leading-[1.06] text-[#171A18] sm:text-[44px]">
              The Seven Summits
            </h2>

            <p className="mt-3 text-[15px] leading-relaxed text-[#747A75]">
              From Antarctica’s Ellsworth Mountains to Alaska’s Denali and Nepal’s Mount Everest, progress across all seven continental high points under cohesive Kathmandu-led logistics.
            </p>

            {/* Hairline Interactive 7-Peak Index */}
            <div
              role="tablist"
              aria-label="Select continental summit"
              className="mt-7 border-t border-[#E8EAE6]"
            >
              {SEVEN_SUMMITS_LIST.map((peak, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={peak.slug}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`relative flex w-full items-center justify-between gap-4 border-b px-3.5 py-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#536B5B] ${
                      isSelected
                        ? 'border-[#B5A58B] bg-white text-[#171A18]'
                        : 'border-[#E8EAE6] text-[#747A75] hover:bg-white/75 hover:text-[#171A18]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="seven-summits-active-bar"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#536B5B]"
                      />
                    )}
                    <div className="min-w-0">
                      <span className="block truncate text-[14px] font-medium text-[#171A18]">
                        {peak.name}
                      </span>
                      <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#747A75]">
                        {peak.continent}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-[12px] tabular-nums shrink-0 ${
                        isSelected ? 'font-medium text-[#536B5B]' : 'text-[#747A75]'
                      }`}
                    >
                      {peak.elevation}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7">
              <Link
                to="/seven-summits"
                className="group inline-flex items-center gap-3 bg-[#171A18] px-6 py-3.5 text-[13px] font-medium text-white transition-colors hover:bg-[#536B5B] whitespace-nowrap shrink-0"
              >
                <span>Open Interactive World Map</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Column: Gallery-Matted Peak Plate Synchronized with Active Row */}
          <div className="lg:col-span-7">
            <div className="border border-[#E8EAE6] bg-white p-3 sm:p-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171A18]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePeak.slug}
                    src={activeImage.src}
                    alt={activeImage.alt}
                    referrerPolicy="no-referrer"
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1, scale: isCropFramed ? 1.16 : 1 }
                        : { opacity: 0.25, scale: isCropFramed ? 1.2 : 1.04 }
                    }
                    animate={{ opacity: 1, scale: isCropFramed ? 1.16 : 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0.2 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full object-cover object-center"
                  />
                </AnimatePresence>

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171A18]/88 via-[#171A18]/24 to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePeak.slug}
                      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#B5A58B] tabular-nums">
                        {activePeak.countryCoords}
                      </p>
                      <h3 className="mt-1.5 font-serif text-[30px] font-normal leading-none text-white sm:text-[36px]">
                        {activePeak.name}
                      </h3>
                    </motion.div>
                  </AnimatePresence>

                  <Link
                    to={`/expeditions/${activePeak.slug}`}
                    className="self-start border-b border-white/60 pb-1 font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-white transition-colors hover:border-[#B5A58B] hover:text-[#B5A58B] sm:self-end whitespace-nowrap shrink-0"
                  >
                    View Peak Dossier
                  </Link>
                </div>
              </div>

              {/* Archival Plate Footer Caption matching Museum/Gallery Constitution */}
              <div className="mt-3 flex flex-col justify-between gap-2 px-1 pt-1 sm:flex-row sm:items-center">
                <p className="font-serif text-[13.5px] italic text-[#747A75]">
                  Fig. 0{activeIndex + 1} — {activePeak.routeNote}
                </p>
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase tabular-nums text-[#536B5B] shrink-0">
                  {activePeak.continent} · {activePeak.elevation}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
