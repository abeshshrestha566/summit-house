import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Compass } from 'lucide-react';
import type { Expedition } from '../data/expeditions';
import { MediaImage } from './MediaImage';

interface WorldMapSevenSummitsProps {
  summits: Expedition[];
}

// Accurate projection coordinates on 1000x540 equirectangular canvas
const SUMMIT_COORDS: Record<string, { x: number; y: number; latLon: string }> = {
  denali: { x: 138, y: 120, latLon: '63.07° N, 151.01° W' },
  aconcagua: { x: 294, y: 378, latLon: '32.65° S, 70.01° W' },
  'vinson-massif': { x: 266, y: 500, latLon: '78.53° S, 85.62° W' },
  elbrus: { x: 604, y: 164, latLon: '43.35° N, 42.44° E' },
  kilimanjaro: { x: 594, y: 304, latLon: '3.07° S, 37.35° E' },
  everest: { x: 726, y: 212, latLon: '27.99° N, 86.93° E' },
  'puncak-jaya': { x: 868, y: 308, latLon: '4.08° S, 137.18° E' },
};

const KATHMANDU_ORIGIN = { x: 720, y: 214 };

function buildArcPath(x1: number, y1: number, x2: number, y2: number): string {
  const mx = (x1 + x2) / 2;
  const dist = Math.hypot(x2 - x1, y2 - y1);
  const lift = Math.min(95, dist * 0.24);
  const my = Math.min(y1, y2) - lift;
  return `M ${x1},${y1} Q ${mx},${my} ${x2},${y2}`;
}

export function WorldMapSevenSummits({ summits }: WorldMapSevenSummitsProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(summits[0]?.slug ?? 'everest');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const displayedSlug = hoveredSlug ?? selectedSlug;
  const active = summits.find((s) => s.slug === displayedSlug) ?? summits[0];
  const activeCoord = active ? SUMMIT_COORDS[active.slug] ?? active.mapCoords : undefined;

  return (
    <div className="border border-[#E8EAE6] bg-[#F7F8F6] p-6 lg:p-10">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E8EAE6] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-[12px] font-medium tracking-[0.16em] text-[#536B5B]">
            Interactive Continental Cartography
          </p>
          <h2 className="mt-1 font-serif text-[32px] leading-tight text-[#171A18]">
            Seven Continental Summits
          </h2>
        </div>
        <p className="text-[13px] text-[#747A75]">
          Hover or select any summit marker to inspect elevation, season, and route dossier.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Interactive Vector World Map */}
        <div className="flex flex-col justify-between lg:col-span-8">
          <div className="relative overflow-x-auto border border-[#E8EAE6] bg-white p-4">
            <svg
              viewBox="0 0 1000 540"
              className="h-auto w-full min-w-[620px]"
              role="img"
              aria-label="Interactive world map highlighting all Seven Summits locations"
            >
              {/* Subtle Cartographic Graticules */}
              {[90, 180, 270, 360, 450].map((y) => (
                <line
                  key={`lat-${y}`}
                  x1="0"
                  y1={y}
                  x2="1000"
                  y2={y}
                  stroke={y === 270 ? '#D8DBD5' : '#EFEFEF'}
                  strokeWidth={y === 270 ? '1' : '0.8'}
                  strokeDasharray={y === 270 ? undefined : '4 4'}
                />
              ))}
              {[166, 333, 500, 666, 833].map((x) => (
                <line
                  key={`lon-${x}`}
                  x1={x}
                  y1="0"
                  x2={x}
                  y2="540"
                  stroke="#EFEFEF"
                  strokeWidth="0.8"
                  strokeDasharray="4 4"
                />
              ))}

              {/* Refined Continental Landmasses */}
              <g fill="#ECEEE9" stroke="#D2D6CE" strokeWidth="1" strokeLinejoin="round">
                {/* North America */}
                <path d="M 75,112 L 122,82 L 195,70 L 260,72 L 308,95 L 332,126 L 298,154 L 270,185 L 245,212 L 222,248 L 200,256 L 184,234 L 164,195 L 138,162 L 118,142 L 84,132 Z" />
                {/* Greenland */}
                <path d="M 338,44 L 408,36 L 426,68 L 385,105 L 348,88 Z" />
                {/* South America */}
                <path d="M 238,274 L 288,266 L 342,298 L 372,344 L 354,398 L 320,446 L 288,476 L 272,442 L 266,386 L 246,336 L 232,298 Z" />
                {/* Europe */}
                <path d="M 455,152 L 462,118 L 496,92 L 548,74 L 598,84 L 615,126 L 598,168 L 562,186 L 520,188 L 478,180 Z" />
                {/* Africa */}
                <path d="M 460,210 L 522,202 L 578,208 L 618,248 L 634,274 L 604,334 L 584,392 L 548,418 L 524,392 L 508,334 L 476,294 L 448,256 Z" />
                {/* Madagascar */}
                <path d="M 618,348 L 632,342 L 626,386 L 612,382 Z" />
                {/* Asia */}
                <path d="M 598,84 L 718,68 L 832,82 L 908,118 L 882,162 L 856,198 L 826,232 L 774,264 L 732,262 L 696,246 L 654,232 L 618,206 L 602,168 Z" />
                {/* Japan / East Asian Arc */}
                <path d="M 862,146 L 878,136 L 874,174 L 854,182 Z" />
                {/* Maritime SE Asia & Oceania / New Guinea / Australia */}
                <path d="M 768,288 L 812,286 L 828,312 L 784,316 Z" />
                <path d="M 848,298 L 892,306 L 888,322 L 846,314 Z" />
                <path d="M 796,356 L 872,342 L 910,378 L 896,422 L 832,428 L 782,398 Z" />
                {/* Antarctica */}
                <path d="M 110,504 L 285,488 L 480,494 L 720,492 L 885,500 L 895,532 L 105,532 Z" />
              </g>

              {/* Great-circle arcs from Kathmandu Operations HQ */}
              {summits.map((summit) => {
                const pt = SUMMIT_COORDS[summit.slug] ?? summit.mapCoords;
                if (!pt || summit.slug === 'everest') return null;
                const isActive = summit.slug === active?.slug;
                return (
                  <path
                    key={`arc-${summit.slug}`}
                    d={buildArcPath(KATHMANDU_ORIGIN.x, KATHMANDU_ORIGIN.y, pt.x, pt.y)}
                    fill="none"
                    stroke={isActive ? '#536B5B' : '#D5D8D2'}
                    strokeWidth={isActive ? '1.8' : '0.9'}
                    strokeDasharray={isActive ? '5 4' : '2 4'}
                    className="transition-all duration-300"
                  />
                );
              })}

              {/* Summit Markers */}
              {summits.map((summit) => {
                const pt = SUMMIT_COORDS[summit.slug] ?? summit.mapCoords;
                if (!pt) return null;
                const isActive = summit.slug === active?.slug;
                const isHovered = summit.slug === hoveredSlug;
                const shortName = summit.name
                  .replace('Mount ', '')
                  .replace(' (Carstensz Pyramid)', '');

                return (
                  <g
                    key={summit.slug}
                    role="button"
                    tabIndex={0}
                    aria-label={`${summit.name}, ${summit.continent}, ${summit.elevationDisplay}`}
                    onMouseEnter={() => setHoveredSlug(summit.slug)}
                    onMouseLeave={() => setHoveredSlug(null)}
                    onFocus={() => setHoveredSlug(summit.slug)}
                    onBlur={() => setHoveredSlug(null)}
                    onClick={() => setSelectedSlug(summit.slug)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSlug(summit.slug);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    {/* Hit area */}
                    <circle cx={pt.x} cy={pt.y} r={20} fill="transparent" />

                    {/* Outer Halo Ring when active or hovered */}
                    {(isActive || isHovered) && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={15}
                        fill="none"
                        stroke="#536B5B"
                        strokeWidth="1.2"
                        strokeOpacity="0.55"
                      />
                    )}

                    {/* Summit Triangle / Circle Marker */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 8.5 : 6}
                      fill={isActive ? '#536B5B' : '#FFFFFF'}
                      stroke="#171A18"
                      strokeWidth={isActive ? '2' : '1.5'}
                      className="transition-all duration-200"
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 2.5 : 2}
                      fill={isActive ? '#FFFFFF' : '#171A18'}
                    />

                    {/* Label Tag */}
                    <text
                      x={pt.x + 13}
                      y={pt.y + 4}
                      className={`font-sans text-[11.5px] transition-colors ${
                        isActive
                          ? 'fill-[#171A18] font-semibold'
                          : 'fill-[#747A75] font-medium'
                      }`}
                    >
                      {shortName}
                    </text>

                    {/* Hover Tooltip Elevation Badge inside SVG */}
                    {isActive && (
                      <text
                        x={pt.x + 13}
                        y={pt.y + 18}
                        className="fill-[#536B5B] font-mono text-[10px]"
                      >
                        {summit.elevationDisplay}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Interactive Continental Selector Strip */}
          <div className="mt-4 flex flex-wrap gap-2">
            {summits.map((summit) => {
              const isSelected = summit.slug === active?.slug;
              return (
                <button
                  key={summit.slug}
                  type="button"
                  onMouseEnter={() => setHoveredSlug(summit.slug)}
                  onMouseLeave={() => setHoveredSlug(null)}
                  onClick={() => setSelectedSlug(summit.slug)}
                  className={`border px-3.5 py-2 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'border-[#171A18] bg-[#171A18] text-white'
                      : 'border-[#E8EAE6] bg-white text-[#171A18] hover:border-[#536B5B]'
                  }`}
                >
                  {summit.continent} · {summit.name.replace('Mount ', '').replace(' (Carstensz Pyramid)', '')}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Expedition Preview Card */}
        <div className="lg:col-span-4">
          {active && (
            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between border border-[#E8EAE6] bg-white"
              >
                <div>
                  <MediaImage imageKey={active.image} aspectClassName="aspect-[16/10]" />
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span className="font-medium tracking-wider text-[#536B5B]">
                        {active.continent}
                      </span>
                      {activeCoord && 'latLon' in activeCoord && (
                        <span className="font-mono text-[11px] tabular-nums text-[#747A75]">
                          {activeCoord.latLon}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-serif text-[28px] leading-tight text-[#171A18]">
                      {active.name}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-[#747A75]">{active.location}</p>

                    <p className="mt-4 text-[14px] leading-relaxed text-[#747A75]">
                      {active.heroIntro}
                    </p>

                    <dl className="mt-5 space-y-2.5 border-t border-[#E8EAE6] pt-4 text-[13px]">
                      <div className="flex justify-between">
                        <dt className="text-[#747A75]">Summit Elevation</dt>
                        <dd className="font-mono font-medium tabular-nums text-[#171A18]">
                          {active.elevationDisplay}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-[#747A75]">Duration</dt>
                        <dd className="font-medium tabular-nums text-[#171A18]">{active.durationDisplay}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-[#747A75]">Season</dt>
                        <dd className="font-medium text-right text-[#171A18]">{active.bestSeason}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-[#747A75]">Technical Grade</dt>
                        <dd className="font-medium text-right text-[#171A18]">{active.difficulty}</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="border-t border-[#E8EAE6] p-6 pt-4 flex items-center justify-between gap-3">
                  <Link
                    to={`/expeditions/${active.slug}`}
                    className="inline-flex items-center gap-2 bg-[#171A18] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#536B5B] transition-colors"
                  >
                    <span>View Expedition</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/enquire?expedition=${active.slug}`}
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#536B5B] hover:text-[#171A18]"
                  >
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Enquire</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
