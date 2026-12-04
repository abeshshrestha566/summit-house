import { useEffect, useMemo, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Gauge,
  MapPin,
  Mountain,
  RotateCcw,
  ZoomIn,
} from 'lucide-react';
import { getSevenSummits } from '../data/expeditions';
import { PortfolioHero } from '../components/PortfolioHero';
import { ExpeditionCard } from '../components/ExpeditionCard';
import { MediaImage } from '../components/MediaImage';
import { Reveal, RevealItem, RevealStagger } from '../components/Reveal';

/* =====================================================================
   World geometry (equirectangular, stylised low-poly coastlines)
   ===================================================================== */

const MAP_W = 1000;
const MAP_H = 483;
const LAT_TOP = 84;
const LAT_SPAN = 174; // 84°N → 90°S
const ZOOM = 2.1;
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const mapX = (lon: number) => ((lon + 180) / 360) * MAP_W;
const mapY = (lat: number) => ((LAT_TOP - lat) / LAT_SPAN) * MAP_H;

function toPath(points: string) {
  const pts = points
    .trim()
    .split(/\s+/)
    .map((p) => p.split(',').map(Number));
  return `M${pts.map(([lo, la]) => `${mapX(lo).toFixed(1)} ${mapY(la).toFixed(1)}`).join('L')}Z`;
}

// "lon,lat lon,lat …" — one string per landmass
const LAND: string[] = [
  // North America
  '-168,65.5 -163,69 -156,71.2 -141,69.6 -125,70 -110,68.3 -95,69 -85,69.5 -82,66 -90,63.5 -94,60 -93,57 -85,55.2 -80,52 -79,56 -77,60 -72,61.5 -65,60 -62,57 -57,53.5 -60,50.2 -66,49.5 -64,46 -60,46 -66,43.7 -70,43.2 -70,41.6 -74,40.5 -76,37 -76,35 -81,31 -80,27 -80.2,25.3 -82,27 -84,30 -89,30 -94,29.5 -97,27 -97.7,22 -95,18.7 -91,18.7 -90.5,21 -87,21.5 -88,16 -84,15.7 -83,11 -79.5,9.3 -77.5,8.3 -79,7.4 -82,8 -85.5,10 -87.5,13 -92,14.5 -96,15.7 -101,17.5 -105.5,20 -105.5,23 -109,26 -112.5,29.5 -114.7,31.7 -117,32.5 -120.5,34.5 -124,40 -124,46 -123,49 -127,51 -131,55 -136,58 -141,60 -146,60.5 -150,59.5 -152,59.2 -158,57 -163,55 -157,58.5 -162,59.5 -165,62 -161,64.5',
  // Greenland, Baffin, Ellesmere, Victoria, Newfoundland
  '-73,78.5 -62,82 -40,83.5 -22,82 -18,77 -20,72 -24,70 -32,68 -40,65 -43,60 -49,62 -53,66 -55,70 -60,76 -68,77',
  '-80,73.5 -72,71.5 -62,66.5 -65,63 -72,63.5 -77,65 -80,68 -86,70.5',
  '-90,76.5 -75,78 -62,82 -75,82.8 -88,81 -92,78',
  '-118,69 -105,69.5 -101,72.5 -106,73.5 -117,72.5',
  '-59,47.6 -53,46.7 -52.7,47.6 -55.5,51.5 -57,51.2',
  // Cuba, Iceland, Ireland, Britain
  '-85,22 -80,23 -74,20 -77.5,19.8 -82,22',
  '-24,65.5 -22,66.4 -16,66.5 -13.5,65 -18,63.4 -22,63.8',
  '-10,52 -6,52.2 -6,54.5 -8,55.2 -10,54',
  '-5.5,50 1.5,51 1.7,52.8 0,53.5 -0.5,55 -2,57 -3.5,58.6 -5,58.6 -6,57 -5,55 -3,54.5 -3.5,53 -4.5,52 -5.2,51.7 -3,51.3',
  // South America
  '-77.5,8.5 -72,12 -64,10.5 -60,8.5 -52,5 -50,0 -44,-2.5 -35,-5.5 -35,-9 -39,-14 -39,-18 -41,-22 -45,-23.5 -48.5,-26 -49,-29 -53,-34 -57,-35 -57.5,-38 -62,-39 -65,-41 -64,-43 -67,-46 -66,-48 -69,-51 -68.5,-53 -71,-54 -74,-52 -75,-47 -73.5,-40 -73.5,-37 -71.5,-30 -70.5,-23 -70.2,-18 -75,-15 -78,-10 -81,-5 -80,-2 -80.5,0 -78.5,2 -77.5,6',
  // Eurasia
  '-9.3,43 -9,38.5 -8.8,37 -6,36.2 -2,36.8 0,38.5 0.5,40.5 3,42 5,43.3 7.5,43.7 9,44.3 11,42.5 12.5,41.5 15.5,40 16,38 17.2,40 18.5,40.2 16,41.5 14,42.5 12.3,44.5 13.5,45.7 15.5,44 18.5,42.5 19.5,40.5 21,38 23,36.5 24,38.2 23.5,40 26,40.8 26.5,38.5 28,36.7 31,36.8 34,36.2 36,36.5 36,34.5 35,33 34.3,31.3 34.9,29.5 35,28 37,25 38.5,22 39.5,19 41.5,16 43,13 44,12.7 45,12.8 48.5,14 52,15.8 55,17 57.5,19 59.5,22.5 58.5,23.8 56.5,26 55.5,25 54,24.2 52,24 51.5,25.3 50.8,26.2 50,28 48.2,29.9 49.5,30.4 50.5,29.5 52,27.5 54.5,26.5 57,27 57.5,25.7 61.5,25.2 66.5,25.3 68,23.8 70,22 72.7,21 72.8,19 73.5,16 74.7,12.5 76.3,9.5 77.5,8.1 79,9.2 80.2,12.5 80.2,15.7 82.5,17 85,19.5 87,21 89,21.8 91.5,22.5 92.3,20.5 94.3,16.5 97.7,16.5 98.2,14 98.5,10 99.5,7.5 100.3,6 101.5,2.8 103.5,1.3 104.3,1.6 103.5,5 102.5,6.2 100.5,7 99.9,9.5 99.6,11 100.1,13.2 100.9,13.4 102.3,12.3 104.8,10 106.5,9.8 108.2,11 109.3,13 109,15.2 106.8,19 105.8,19.8 107.5,21.2 108.5,21.7 110,20.5 110.5,21.5 113,22 114.2,22.3 116.5,23 118.5,24.5 120.5,26.5 122,29.5 121.5,31.5 120.5,33 119.2,34.5 120.5,36.5 122.5,37 120.8,37.8 118.5,37.2 117.7,38.8 119,39.2 121,40.5 121.8,39 124,39.8 125,38.2 126.5,37.2 126.5,34.6 128.5,35 129.5,36.5 129.3,38.5 127.5,39.8 128.5,40.8 130.5,42.5 132,43 135,44 137.5,46 140,48.5 141,52 139,54 138,54.5 140,56 143,59 150,59.4 156,61.8 162,62 165,60.5 170,60 176,62.5 178,64.5 180,65 180,69.2 170,69.7 160,70 150,71.3 140,72.5 130,71 126,73.5 113,73.7 106,77.5 100,76.5 90,75.5 80,73.5 73,72.5 68,69 66,70 60,69.5 57,68.5 53,68.5 44,68 41,67 35,69.5 30,70 25,71 18,70 14,68 12,65.5 8,63 5,61 5,59 7,58 10,59 11.5,58.5 12.8,56 11,54.2 8.8,54.1 8.5,53.8 7,53.5 5,53 4,51.5 2,51 1.6,50.2 -1.5,49.7 -4.5,48.6 -3,47.8 -1.5,46.2 -1.3,44 -1.8,43.4 -8.5,43.5',
  // Africa
  '-9.8,31 -6,35.8 -2,35.2 3,36.8 10,37.2 11,35.5 10,34 11.5,32.9 15,32.3 19.5,30.3 20,32.2 23,32.7 26,31.5 30,31.3 32.3,31.2 34,29.8 33,28 33.8,27.5 35.5,24 37.2,21 38.8,18 39.9,15.5 41.5,13.5 43.2,12.4 44,10.5 47,11.2 51.2,11.8 51,10.4 49.5,7 47.5,4 43.5,0 41,-2 39.5,-5 39,-8 40.5,-11 40.5,-15 37,-18 35,-21 35.5,-24 33,-25.8 32.5,-28.5 30.5,-31.5 27.5,-33.5 25.5,-34 22,-34.2 20,-34.8 18.4,-34 17.5,-32 15,-27 14.5,-22.5 12,-18 13.5,-12 12.3,-6 9,-1 9.5,3.5 8.5,4.5 5,5.5 2,6.2 -2,4.8 -5,5 -8,4.5 -11.5,7 -13.2,9 -16.7,12.5 -17.5,14.7 -16.5,19 -17,21 -15.5,25 -13,27.5',
  // Madagascar
  '49.3,-12 50.5,-15.5 47.5,-24.5 45,-25 43.5,-22 44.4,-16 47,-15',
  // Australia, Tasmania, New Zealand
  '113.5,-22 114.5,-26 115,-30 115,-34 118,-35 123,-34 126,-32.5 131.5,-31.5 135.5,-34.8 138.5,-35.5 140.5,-38 144,-38.5 147,-38.5 150,-37 151.5,-33 153.3,-28 153,-25 150,-22.5 148.5,-20.5 146,-18.5 145.5,-15 143.5,-14 142.5,-10.8 141.5,-13 141.7,-16 139.5,-17.5 137,-16 135.5,-15 136.7,-12.2 132.5,-11.5 130.5,-12.5 129.5,-14.8 126.5,-14 124,-16.5 122,-17.5 121,-19.5 116.5,-20.7 114,-22',
  '144.7,-40.7 148.3,-41 147.5,-43.5 145.8,-43.5',
  '172.7,-34.5 175.5,-37 178.5,-37.7 177,-39.5 175,-41.5 174.8,-39.5 173.8,-39.2',
  '172.7,-40.5 174.2,-41.8 171.2,-44.5 169,-46.5 166.5,-46 168.5,-44 171,-42.5 172.4,-41.2',
  // Japan, Sakhalin-side islands, South-East Asia
  '130.8,31.5 131.5,33.5 135,34 136.8,34.5 139.8,35 141,36.5 141.5,38.5 142,40 141.5,41.5 140,40.5 139.8,38 137,37 136,35.7 133,35.5 131,34.2 130.8,33.8',
  '140,42 141.5,43 145,43.3 143,44.8 141.7,45.5 141,43.5',
  '95.3,5.6 98,4 100.5,1.5 104,-1.5 106,-3.2 105.8,-5.9 104.5,-5.9 101,-3 98.5,0.5 96,3',
  '109,1.5 111,1.8 113.8,3.2 116,6.5 117.8,6.8 119,5 117.5,1 116,-3.5 114,-4 110.5,-3 109.2,-1',
  '105.2,-6.2 108,-6.3 111,-6.5 114.5,-7.7 114.5,-8.6 110,-8.2 106.5,-7.5',
  '119.4,-5.5 120.3,-3 121,-1 120.5,1 124.8,1.5 125,0.8 123,0.5 121.5,-1 123,-4 122,-5 120.5,-5.5',
  '131,-0.8 135,-3.3 138,-1.7 141,-2.6 146,-5.5 148,-8.3 150.5,-10.5 147,-10.2 143,-9 141,-9 138,-8.3 135,-4.5 132,-3',
  '120,18.5 122,18.5 122.2,16 121.5,14.5 124,12.5 122,13.5 120.5,14.2 120,16',
  '122,7 125.5,9.8 126.5,8 126,6.2 124,6.2',
  '79.8,9.5 81.8,7.5 81.2,6 80,6.3',
  // Antarctica
  '-180,-78 -170,-78.5 -160,-78 -150,-76.5 -130,-74 -115,-74.5 -102,-73.5 -100,-72 -90,-73.5 -80,-73.3 -75,-71.5 -70,-69.5 -66,-66.5 -62,-64.2 -57.5,-63.5 -58,-65 -60,-68 -62,-72 -58,-75.5 -50,-77.5 -40,-78 -30,-76 -20,-72.5 -10,-71 0,-70 10,-69.5 20,-70 30,-69.5 40,-68.5 50,-67.5 60,-67.5 70,-68 75,-69 80,-67 90,-66 100,-66.5 110,-66.5 120,-66.5 130,-66 140,-66.5 150,-69.5 160,-70.5 165,-72 165,-75 170,-77 180,-78 180,-90 -180,-90',
];
const LAND_PATH = LAND.map(toPath).join('');

const GRATICULE_LON = [-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150];
const GRATICULE_LAT = [60, 30, 0, -30, -60];

/* ---------- Summit geography (matched to your expedition data by name/slug) ---------- */

interface GeoDef {
  test: RegExp;
  continent: string;
  lat: number;
  lon: number;
  fallback: number;
}

const GEO: GeoDef[] = [
  { test: /everest/, continent: 'Asia', lat: 27.99, lon: 86.93, fallback: 8849 },
  { test: /aconcagua/, continent: 'South America', lat: -32.65, lon: -70.01, fallback: 6961 },
  { test: /denali|mckinley/, continent: 'North America', lat: 63.07, lon: -151.0, fallback: 6190 },
  { test: /kilimanjaro/, continent: 'Africa', lat: -3.07, lon: 37.35, fallback: 5895 },
  { test: /elbrus/, continent: 'Europe', lat: 43.35, lon: 42.44, fallback: 5642 },
  { test: /vinson/, continent: 'Antarctica', lat: -78.53, lon: -85.62, fallback: 4892 },
  { test: /carstensz|puncak|jaya/, continent: 'Oceania', lat: -4.08, lon: 137.16, fallback: 4884 },
  { test: /kosciuszko|kosciusko/, continent: 'Australia', lat: -36.46, lon: 148.26, fallback: 2228 },
];

type Summit = ReturnType<typeof getSevenSummits>[number];

interface Entry {
  summit: Summit;
  geo: GeoDef | null;
  elev: number;
  continent: string;
}

const parseElev = (s: string): number | null => {
  const m = s.replace(/,/g, '').match(/\d+(\.\d+)?/);
  return m ? Number(m[0]) : null;
};
const pad = (n: number) => String(n).padStart(2, '0');
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

const CLIMBED_KEY = 'summit-house:seven-summits-climbed';
function loadClimbed(): string[] {
  try {
    const raw = window.localStorage.getItem(CLIMBED_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

/* =====================================================================
   Atlas section
   ===================================================================== */

function SummitAtlas({ summits }: { summits: Summit[] }) {
  const reduce = Boolean(useReducedMotion());

  const entries = useMemo<Entry[]>(
    () =>
      summits
        .map((summit) => {
          const hay = `${summit.slug} ${summit.name}`.toLowerCase();
          const geo = GEO.find((g) => g.test.test(hay)) ?? null;
          const elev = parseElev(summit.elevationDisplay) ?? geo?.fallback ?? 0;
          return { summit, geo, elev, continent: geo?.continent ?? 'Worldwide' };
        })
        .sort((a, b) => b.elev - a.elev),
    [summits]
  );

  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [climbed, setClimbed] = useState<string[]>(loadClimbed);

  useEffect(() => {
    try {
      window.localStorage.setItem(CLIMBED_KEY, JSON.stringify(climbed));
    } catch {
      /* storage unavailable */
    }
  }, [climbed]);

  if (!entries.length) return null;

  const selIndex = Math.max(
    0,
    entries.findIndex((e) => e.summit.slug === selectedSlug)
  );
  const sel = entries[selIndex];
  const s = sel.summit;
  const maxElev = Math.max(...entries.map((e) => e.elev), 1);
  const climbedCount = entries.filter((e) => climbed.includes(e.summit.slug)).length;
  const isClimbed = climbed.includes(s.slug);

  const select = (slug: string, zoom = false) => {
    setSelectedSlug(slug);
    if (zoom) setZoomed(true);
  };
  const step = (dir: 1 | -1) => select(entries[(selIndex + dir + entries.length) % entries.length].summit.slug);
  const toggleClimbed = (slug: string) =>
    setClimbed((prev) => (prev.includes(slug) ? prev.filter((x) => x !== slug) : [...prev, slug]));

  /* Map camera: zoom around the selected summit, clamped so edges never show */
  const z = zoomed && sel.geo ? ZOOM : 1;
  const fx = sel.geo ? (sel.geo.lon + 180) / 360 : 0.5;
  const fy = sel.geo ? (LAT_TOP - sel.geo.lat) / LAT_SPAN : 0.5;
  const lim = ((z - 1) / 2) * 100;
  const tx = z === 1 ? 0 : clamp(-(fx - 0.5) * z * 100, -lim, lim);
  const ty = z === 1 ? 0 : clamp(-(fy - 0.5) * z * 100, -lim, lim);
  const camera = { duration: reduce ? 0 : 0.9, ease: EASE };

  const onMapKey = (e: ReactKeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      step(-1);
    } else if (e.key === 'z' || e.key === 'Z') {
      if (sel.geo) setZoomed((v) => !v);
    } else if (e.key === 'Escape' && zoomed) {
      setZoomed(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#526C7D]">
            Interactive continental cartography
          </p>
          <h2 className="mt-4 font-serif text-[36px] leading-[1.04] tracking-[-0.03em] text-[#142430] sm:text-[48px]">
            Seven continents, one circuit
          </h2>
          <p className="mt-4 max-w-xl text-[16px] leading-8 text-[#5F6F79]">
            Select a summit on the map or from the ladder. Zoom in on its continent, compare heights, and keep track of your own circuit.
          </p>
        </div>

        <div className="flex items-center gap-4 self-start rounded-full border border-[#D6E0E6] bg-white py-2.5 pl-3 pr-6 lg:self-auto">
          <span className="relative grid h-14 w-14 place-items-center">
            <svg viewBox="0 0 44 44" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
              <circle cx="22" cy="22" r="18" fill="none" stroke="#DCE5EA" strokeWidth="4" />
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke="#29495D"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={113.1}
                strokeDashoffset={113.1 * (1 - climbedCount / entries.length)}
                className="transition-[stroke-dashoffset] duration-700"
              />
            </svg>
            <span className="relative font-mono text-[13px] font-semibold tabular-nums text-[#142430]">
              {climbedCount}/{entries.length}
            </span>
          </span>
          <span>
            <span className="block text-[14px] font-semibold text-[#142430]">Your circuit</span>
            <span className="block text-[12px] text-[#697983]">
              {climbedCount === 0 ? 'Mark summits as climbed' : `${climbedCount} of ${entries.length} summits climbed`}
            </span>
          </span>
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_380px] lg:gap-8">
        {/* ============ MAP ============ */}
        <div
          role="group"
          aria-label="Seven Summits world map. Arrow keys browse summits, Z zooms."
          onKeyDown={onMapKey}
          className="relative overflow-hidden rounded-[28px] border border-[#1C3647] bg-[#0E2130] shadow-[0_40px_90px_-50px_rgba(10,31,44,0.85)] lg:col-start-1 lg:row-start-1"
        >
          <div className="relative aspect-[1000/483] w-full">
            <motion.div
              className="absolute inset-0"
              initial={false}
              animate={{ scale: z, x: `${tx}%`, y: `${ty}%` }}
              transition={camera}
            >
              <svg
                viewBox={`0 0 ${MAP_W} ${MAP_H}`}
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
                role="img"
                aria-label="Stylised world map"
              >
                <defs>
                  <pattern id="ss-dots" width="7" height="7" patternUnits="userSpaceOnUse">
                    <circle cx="3.5" cy="3.5" r="1.35" fill="#7FA3B8" />
                  </pattern>
                  <radialGradient id="ss-ocean" cx="50%" cy="40%" r="75%">
                    <stop offset="0%" stopColor="#16324A" />
                    <stop offset="100%" stopColor="#0B1B28" />
                  </radialGradient>
                </defs>
                <rect width={MAP_W} height={MAP_H} fill="url(#ss-ocean)" />

                {GRATICULE_LON.map((lon) => (
                  <line
                    key={`lo${lon}`}
                    x1={mapX(lon)}
                    x2={mapX(lon)}
                    y1="0"
                    y2={MAP_H}
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
                {GRATICULE_LAT.map((lat) => (
                  <line
                    key={`la${lat}`}
                    x1="0"
                    x2={MAP_W}
                    y1={mapY(lat)}
                    y2={mapY(lat)}
                    stroke={lat === 0 ? 'rgba(207,226,236,0.2)' : 'rgba(255,255,255,0.05)'}
                    strokeWidth="1"
                    strokeDasharray={lat === 0 ? '4 4' : undefined}
                    vectorEffect="non-scaling-stroke"
                  />
                ))}

                <path d={LAND_PATH} fill="rgba(127,163,184,0.12)" />
                <path d={LAND_PATH} fill="url(#ss-dots)" opacity="0.8" />
              </svg>

              {/* Glow behind the selected summit */}
              {sel.geo && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute aspect-square w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(207,226,236,0.38),transparent_65%)] transition-all duration-[900ms] ease-out"
                  style={{ left: `${fx * 100}%`, top: `${fy * 100}%` }}
                />
              )}

              {/* Markers */}
              {entries.map((e) => {
                if (!e.geo) return null;
                const mx = (e.geo.lon + 180) / 360;
                const my = (LAT_TOP - e.geo.lat) / LAT_SPAN;
                const isSel = e.summit.slug === sel.summit.slug;
                const done = climbed.includes(e.summit.slug);
                const flip = mx > 0.78;
                return (
                  <div
                    key={e.summit.slug}
                    className="absolute"
                    style={{ left: `${mx * 100}%`, top: `${my * 100}%`, zIndex: isSel ? 20 : 10 }}
                  >
                    <motion.div initial={false} animate={{ scale: 1 / z }} transition={camera}>
                      <button
                        type="button"
                        onClick={() => select(e.summit.slug, true)}
                        aria-pressed={isSel}
                        aria-label={`${e.summit.name}, ${e.continent}, ${e.summit.elevationDisplay}`}
                        className="group absolute left-0 top-0 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFE2EC]"
                      >
                        {isSel && (
                          <span
                            className="absolute h-7 w-7 rounded-full bg-white/30 motion-safe:animate-ping"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={`relative grid place-items-center rounded-full border-2 border-[#0E2130] transition-all duration-300 ${
                            isSel
                              ? 'h-5 w-5 bg-white text-[#0E2130]'
                              : done
                                ? 'h-4 w-4 bg-[#CFE2EC] text-[#0E2130]'
                                : 'h-3.5 w-3.5 bg-[#8FB0C4] group-hover:scale-125'
                          }`}
                        >
                          {(done || isSel) && <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />}
                        </span>
                        <span
                          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium backdrop-blur-md transition-colors ${
                            flip ? 'right-full mr-1.5' : 'left-full ml-1.5'
                          } ${
                            isSel
                              ? 'border-white bg-white font-semibold text-[#142430]'
                              : 'hidden border-white/15 bg-[#0E2130]/70 text-white/85 group-hover:border-white/40 group-hover:text-white md:block'
                          }`}
                        >
                          {e.summit.name}
                          {isSel && (
                            <span className="ml-1.5 font-mono tabular-nums text-[#526C7D]">{e.summit.elevationDisplay}</span>
                          )}
                        </span>
                      </button>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>

            {/* Overlays (do not zoom) */}
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4 sm:p-5">
              <span className="rounded-full border border-white/15 bg-[#0E2130]/70 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#CFE2EC] backdrop-blur-md">
                Seven Summits · {entries.length} routes
              </span>
              <button
                type="button"
                onClick={() => setZoomed((v) => !v)}
                disabled={!sel.geo}
                className="pointer-events-auto inline-flex min-h-9 items-center gap-2 rounded-full border border-white/20 bg-[#0E2130]/70 px-4 text-[12px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#142430] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFE2EC] disabled:pointer-events-none disabled:opacity-40"
              >
                {zoomed ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Full map
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    Zoom to summit
                  </>
                )}
              </button>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
              <span className="hidden items-center gap-4 rounded-full border border-white/10 bg-[#0E2130]/60 px-3.5 py-1.5 text-[11px] text-white/65 backdrop-blur-md sm:inline-flex">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#8FB0C4]" aria-hidden="true" />
                  Summit
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#CFE2EC]" aria-hidden="true" />
                  Climbed
                </span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
                ← → browse · Z zoom
              </span>
            </div>
          </div>
        </div>

        {/* ============ DETAIL ============ */}
        <aside
          aria-label="Selected summit"
          className="overflow-hidden rounded-[28px] border border-[#D6E0E6] bg-white shadow-[0_30px_70px_-46px_rgba(10,31,44,0.55)] lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={s.slug}
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.26, ease: EASE }}
              aria-live="polite"
            >
              <div className="relative bg-[#142630]">
                <MediaImage imageKey={s.image} aspectClassName="aspect-[4/3]" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07131B]/75 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-[#07131B]/45 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                  {sel.continent}
                </span>
                {isClimbed && (
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[#29495D]">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    Climbed
                  </span>
                )}
              </div>

              <div className="p-6 sm:p-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#526C7D]">
                  Summit {pad(selIndex + 1)} / {pad(entries.length)}
                </p>
                <h3 className="mt-3 font-serif text-[30px] leading-[1.06] tracking-[-0.025em] text-[#142430]">{s.name}</h3>
                <p className="mt-2 flex items-center gap-1.5 text-[13px] text-[#697983]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {s.location}
                </p>
                {s.subtitle && <p className="mt-4 text-[15px] leading-7 text-[#5F6F79]">{s.subtitle}</p>}

                <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 border-y border-[#E3ECF1] py-5">
                  {[
                    { icon: Mountain, label: 'Altitude', value: s.elevationDisplay },
                    { icon: Clock3, label: 'Duration', value: s.durationDisplay },
                    { icon: CalendarDays, label: 'Window', value: s.bestSeason },
                    { icon: Gauge, label: 'Grade', value: s.difficulty },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label}>
                      <dt className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71818B]">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        {label}
                      </dt>
                      <dd className="mt-1.5 text-[14px] font-semibold leading-snug text-[#172A36]">{value}</dd>
                    </div>
                  ))}
                </dl>

                {!sel.geo && (
                  <p className="mt-4 text-[12px] text-[#83929B]">This route is listed on the ladder but not plotted on the map.</p>
                )}

                <div className="mt-6 space-y-3">
                  <Link
                    to={`/${s.routeBase}/${s.slug}`}
                    className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#152B38] px-6 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2D4859] hover:shadow-[0_14px_30px_-18px_rgba(15,42,58,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
                  >
                    View expedition
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => toggleClimbed(s.slug)}
                      aria-pressed={isClimbed}
                      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-4 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2 ${
                        isClimbed
                          ? 'border-[#29495D] bg-[#29495D] text-white'
                          : 'border-[#C7D4DC] bg-white text-[#29495D] hover:border-[#29495D]'
                      }`}
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      {isClimbed ? 'Climbed' : 'Mark climbed'}
                    </button>
                    <Link
                      to={`/enquire?expedition=${s.slug}`}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#C7D4DC] bg-white px-4 text-[13px] font-semibold text-[#29495D] transition-colors hover:border-[#29495D] hover:bg-[#29495D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] focus-visible:ring-offset-2"
                    >
                      Enquire
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between border-t border-[#E3ECF1] bg-[#F9FBFC] px-4 py-3">
            <button
              type="button"
              onClick={() => step(-1)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold text-[#29495D] transition-colors hover:bg-[#EEF3F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Previous
            </button>
            <span className="font-mono text-[11px] tabular-nums text-[#83929B]">
              {pad(selIndex + 1)} / {pad(entries.length)}
            </span>
            <button
              type="button"
              onClick={() => step(1)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold text-[#29495D] transition-colors hover:bg-[#EEF3F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91]"
            >
              Next
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </aside>

        {/* ============ ELEVATION LADDER ============ */}
        <div className="rounded-[28px] border border-[#D6E0E6] bg-white p-3 shadow-[0_22px_60px_-46px_rgba(15,42,58,0.4)] sm:p-4 lg:col-start-1 lg:row-start-2">
          <div className="flex items-center justify-between gap-4 px-3 pb-2 pt-2 sm:px-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#526C7D]">Elevation ladder</p>
            <p className="font-mono text-[11px] text-[#83929B]">Highest → lowest</p>
          </div>
          <ul>
            {entries.map((e, i) => {
              const active = e.summit.slug === sel.summit.slug;
              const done = climbed.includes(e.summit.slug);
              return (
                <li key={e.summit.slug}>
                  <button
                    type="button"
                    onClick={() => select(e.summit.slug)}
                    aria-pressed={active}
                    className={`group flex w-full items-center gap-4 rounded-2xl px-3 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#607E91] sm:px-4 ${
                      active ? 'bg-[#EEF3F6]' : 'hover:bg-[#F4F7F9]'
                    }`}
                  >
                    <span
                      className={`w-7 shrink-0 font-mono text-[12px] tabular-nums ${active ? 'text-[#29495D]' : 'text-[#9AAAB4]'}`}
                    >
                      {pad(i + 1)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                        <span className="flex items-baseline gap-2.5">
                          <span className="font-serif text-[18px] leading-tight text-[#142430]">{e.summit.name}</span>
                          <span className="text-[12px] text-[#83929B]">{e.continent}</span>
                        </span>
                        <span className="font-mono text-[12px] tabular-nums text-[#526C7D]">{e.summit.elevationDisplay}</span>
                      </span>
                      <span className="mt-2 block h-1.5 w-full overflow-hidden rounded-full bg-[#E3ECF1]" aria-hidden="true">
                        <span
                          className={`block h-full rounded-full transition-all duration-700 ${active ? 'bg-[#152B38]' : 'bg-[#9FB4C1] group-hover:bg-[#607E91]'}`}
                          style={{ width: `${Math.max(6, (e.elev / maxElev) * 100)}%` }}
                        />
                      </span>
                    </span>
                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors ${
                        done ? 'border-[#29495D] bg-[#29495D] text-white' : 'border-[#D6E0E6] text-transparent'
                      }`}
                      aria-label={done ? 'Climbed' : undefined}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* =====================================================================
   Page
   ===================================================================== */

export function SevenSummitsPage() {
  const summits = getSevenSummits();

  return (
    <div className="bg-white">
      <PortfolioHero
        kicker="Continental Apex Programme"
        title="The Seven Summits"
        description="Ascend the highest mountain on each of the seven continents—guided with cohesive Kathmandu-trained leadership from Alaska’s Kahiltna Glacier and Antarctica’s Sentinel Range to Mount Everest."
        imageKey="sevenSummits"
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Expeditions', to: '/expeditions' },
          { label: 'Seven Summits' },
        ]}
        stats={[{ value: summits.length, label: 'Summit routes' }, { value: '7', label: 'Continents' }, { value: '1:1', label: 'Expert planning' }]}
      />

      {/* Interactive Continental Cartography */}
      <section className="border-b border-[#D6E0E6] bg-[#F4F7F9]">
        <div className="mx-auto max-w-[1360px] px-6 py-20 lg:px-10 lg:py-24">
          <Reveal>
            <SummitAtlas summits={summits} />
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1360px] px-6 py-20 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#536B5B]">Individual Expeditions</p>
            <h2 className="mt-2 font-serif text-[34px] text-[#171A18]">
              Seven Continents · Seven Distinct Disciplines
            </h2>
            <p className="mt-3 text-[15px] text-[#747A75]">
              Whether completing a multi-year continental circuit or targeting a single iconic mountain such as Aconcagua or Denali, each expedition adapts to regional weather and polar/equatorial logistics.
            </p>
          </Reveal>

          <RevealStagger className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {summits.map((summit) => (
              <RevealItem key={summit.slug}>
                <ExpeditionCard expedition={summit} />
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>
    </div>
  );
}